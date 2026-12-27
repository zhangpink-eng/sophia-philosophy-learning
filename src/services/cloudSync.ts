import type { ClassicReading, GameStats, ReadingAnnotation } from '../types/philosophy';
import type {
  ExperimentResultRecord,
  FlashcardProgressRecord,
  NoteRecord,
  QuoteBookmark,
} from '../context/StudyContext';

export const DEFAULT_SYNC_ENDPOINT = 'https://wisdom-sync.shuhai-math.workers.dev';
export const SYNC_PROFILE_KEY = 'sophia_sync_profile_v1';
export const STUDY_STORAGE_KEY = 'sophia_study_state_v1';
export const THEME_STORAGE_KEY = 'sophia_theme';
export const AI_CONFIG_STORAGE_KEY = 'sophia_ai_config_v1';
export const APP_ID = 'sophia';

const PBKDF2_ITERATIONS = 210000;
const MAX_CONFLICT_RETRIES = 3;

export type SyncStatus = 'disconnected' | 'idle' | 'syncing' | 'synced' | 'error';

export interface SyncProfile {
  endpoint: string;
  spaceName: string;
  vaultId: string;
  authProof: string;
  encKeyJwk: JsonWebKey;
  deviceId: string;
  includeAiConfig: boolean;
  lastRevision: number;
  lastSyncedAt: number | null;
}

export interface SophiaSyncableStudyState {
  completedPhilosophers: string[];
  bookmarkedPhilosophers: string[];
  bookmarkedTerms: string[];
  bookmarkedQuotes: QuoteBookmark[];
  experimentResults: Record<string, ExperimentResultRecord>;
  notes: Record<string, NoteRecord>;
  solvedQuizzes: string[];
  flashcardProgress: Record<string, FlashcardProgressRecord>;
  completedReadings: string[];
  readingAnnotations: Record<string, ReadingAnnotation>;
  customReadings: ClassicReading[];
  gameStats: GameStats;
  theme: 'light' | 'dark';
}

export interface SophiaSnapshot {
  schemaVersion: 1;
  app: 'sophia';
  exportedAt: number;
  studyState: SophiaSyncableStudyState;
  aiConfig?: Record<string, unknown> | null;
}

export interface RemoteVaultRecord {
  version: number;
  revision: number;
  updatedAt: number;
  deviceId: string;
  iv: string;
  ciphertext: string;
}

export interface SyncResult {
  revision: number;
  updatedAt: number;
  pushed: boolean;
  mergedState: SophiaSyncableStudyState;
  mergedAiConfig?: Record<string, unknown> | null;
  appliedRemoteAiConfig: boolean;
}

const DEFAULT_GAME_STATS: GameStats = {
  chronoBest: 0,
  detectiveBest: 0,
  deduceWins: 0,
  archonWins: 0,
  archonEndings: [],
  playedGames: [],
  badges: [],
};

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToBytes(b64: string): Uint8Array {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return copy.buffer;
}

async function sha256Bytes(text: string): Promise<Uint8Array> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return new Uint8Array(digest);
}

function randomDeviceId(): string {
  if (typeof crypto.randomUUID === 'function') {
    return `dev_${crypto.randomUUID()}`;
  }
  const arr = crypto.getRandomValues(new Uint8Array(12));
  return `dev_${bytesToHex(arr)}`;
}

export function normalizeSpaceName(spaceName: string): string {
  return spaceName.trim().toLowerCase();
}

export function validateSyncInputs(spaceName: string, passphrase: string): string | null {
  const normalized = normalizeSpaceName(spaceName);
  if (normalized.length < 4 || normalized.length > 64) {
    return '同步空间名长度需在 4 到 64 个字符之间。';
  }
  if (passphrase.length < 8) {
    return '同步口令长度至少需要 8 位字符。';
  }
  return null;
}

export async function deriveSyncCredentials(
  spaceName: string,
  passphrase: string,
  appId: string = APP_ID,
): Promise<{
  normalizedSpace: string;
  vaultId: string;
  authProof: string;
  encKeyJwk: JsonWebKey;
}> {
  const normalizedSpace = normalizeSpaceName(spaceName);
  const vaultBytes = await sha256Bytes(`wisdom-sync-v1:vault:${appId}:${normalizedSpace}`);
  const saltBytes = await sha256Bytes(`wisdom-sync-v1:salt:${appId}:${normalizedSpace}`);

  const baseKey = await crypto.subtle.importKey(
    'raw',
    toArrayBuffer(new TextEncoder().encode(passphrase)),
    'PBKDF2',
    false,
    ['deriveBits'],
  );

  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: toArrayBuffer(saltBytes),
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    baseKey,
    512,
  );

  const derivedBytes = new Uint8Array(derivedBits);
  const encKeyRaw = derivedBytes.slice(0, 32);
  const authRaw = derivedBytes.slice(32, 64);

  const encKey = await crypto.subtle.importKey(
    'raw',
    toArrayBuffer(encKeyRaw),
    { name: 'AES-GCM', length: 256 },
    true,
    ['encrypt', 'decrypt'],
  );
  const encKeyJwk = await crypto.subtle.exportKey('jwk', encKey);
  const authDigest = await crypto.subtle.digest('SHA-256', toArrayBuffer(authRaw));

  return {
    normalizedSpace,
    vaultId: bytesToHex(vaultBytes),
    authProof: bytesToHex(new Uint8Array(authDigest)),
    encKeyJwk,
  };
}

export async function encryptPayload(
  payload: unknown,
  encKeyJwk: JsonWebKey,
): Promise<{ iv: string; ciphertext: string }> {
  const key = await crypto.subtle.importKey(
    'jwk',
    encKeyJwk,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt'],
  );
  const ivBytes = crypto.getRandomValues(new Uint8Array(12));
  const plainBytes = new TextEncoder().encode(JSON.stringify(payload));
  const cipherBuffer = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: toArrayBuffer(ivBytes) },
    key,
    toArrayBuffer(plainBytes),
  );
  return {
    iv: bytesToBase64(ivBytes),
    ciphertext: bytesToBase64(new Uint8Array(cipherBuffer)),
  };
}

export async function decryptPayload<T>(
  iv: string,
  ciphertext: string,
  encKeyJwk: JsonWebKey,
): Promise<T> {
  const key = await crypto.subtle.importKey(
    'jwk',
    encKeyJwk,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt'],
  );
  try {
    const plainBuffer = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: toArrayBuffer(base64ToBytes(iv)) },
      key,
      toArrayBuffer(base64ToBytes(ciphertext)),
    );
    const text = new TextDecoder().decode(plainBuffer);
    return JSON.parse(text) as T;
  } catch {
    throw new Error('无法解密云端密文：同步口令不匹配或数据已损坏。');
  }
}

export function loadSyncProfile(): SyncProfile | null {
  try {
    const raw = localStorage.getItem(SYNC_PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SyncProfile>;
    if (
      typeof parsed.endpoint !== 'string' ||
      typeof parsed.spaceName !== 'string' ||
      typeof parsed.vaultId !== 'string' ||
      typeof parsed.authProof !== 'string' ||
      !parsed.encKeyJwk ||
      typeof parsed.deviceId !== 'string'
    ) {
      return null;
    }
    return {
      endpoint: parsed.endpoint || DEFAULT_SYNC_ENDPOINT,
      spaceName: parsed.spaceName,
      vaultId: parsed.vaultId,
      authProof: parsed.authProof,
      encKeyJwk: parsed.encKeyJwk,
      deviceId: parsed.deviceId,
      includeAiConfig: Boolean(parsed.includeAiConfig),
      lastRevision: typeof parsed.lastRevision === 'number' ? parsed.lastRevision : 0,
      lastSyncedAt: typeof parsed.lastSyncedAt === 'number' ? parsed.lastSyncedAt : null,
    };
  } catch {
    return null;
  }
}

export function saveSyncProfile(profile: SyncProfile): void {
  try {
    localStorage.setItem(SYNC_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage errors
  }
}

export function clearSyncProfile(): void {
  try {
    localStorage.removeItem(SYNC_PROFILE_KEY);
  } catch {
    // ignore storage errors
  }
}

export async function createSyncProfile(
  spaceName: string,
  passphrase: string,
  includeAiConfig: boolean,
  endpoint: string = DEFAULT_SYNC_ENDPOINT,
): Promise<SyncProfile> {
  const err = validateSyncInputs(spaceName, passphrase);
  if (err) throw new Error(err);
  const creds = await deriveSyncCredentials(spaceName, passphrase, APP_ID);
  return {
    endpoint: endpoint.replace(/\/+$/, ''),
    spaceName: creds.normalizedSpace,
    vaultId: creds.vaultId,
    authProof: creds.authProof,
    encKeyJwk: creds.encKeyJwk,
    deviceId: randomDeviceId(),
    includeAiConfig,
    lastRevision: 0,
    lastSyncedAt: null,
  };
}

function uniqueStrings(a: string[] | undefined, b: string[] | undefined): string[] {
  const set = new Set<string>();
  if (Array.isArray(a)) {
    for (const item of a) if (typeof item === 'string') set.add(item);
  }
  if (Array.isArray(b)) {
    for (const item of b) if (typeof item === 'string') set.add(item);
  }
  return Array.from(set);
}

function mergeById<T extends { id: string }>(localArr: T[] | undefined, remoteArr: T[] | undefined): T[] {
  const map = new Map<string, T>();
  if (Array.isArray(remoteArr)) {
    for (const item of remoteArr) {
      if (item && typeof item.id === 'string') map.set(item.id, item);
    }
  }
  if (Array.isArray(localArr)) {
    for (const item of localArr) {
      if (item && typeof item.id === 'string') map.set(item.id, item);
    }
  }
  return Array.from(map.values());
}

function mergeTimestampMap<T extends { updatedAt: number }>(
  localMap: Record<string, T> | undefined,
  remoteMap: Record<string, T> | undefined,
): Record<string, T> {
  const out: Record<string, T> = {};
  const keys = new Set([
    ...Object.keys(remoteMap && typeof remoteMap === 'object' ? remoteMap : {}),
    ...Object.keys(localMap && typeof localMap === 'object' ? localMap : {}),
  ]);
  for (const key of keys) {
    const l = localMap?.[key];
    const r = remoteMap?.[key];
    if (l && !r) {
      out[key] = l;
    } else if (!l && r) {
      out[key] = r;
    } else if (l && r) {
      out[key] = (Number(l.updatedAt) || 0) >= (Number(r.updatedAt) || 0) ? l : r;
    }
  }
  return out;
}

function mergeExperimentResults(
  localMap: Record<string, ExperimentResultRecord> | undefined,
  remoteMap: Record<string, ExperimentResultRecord> | undefined,
): Record<string, ExperimentResultRecord> {
  const out: Record<string, ExperimentResultRecord> = {};
  const keys = new Set([
    ...Object.keys(remoteMap && typeof remoteMap === 'object' ? remoteMap : {}),
    ...Object.keys(localMap && typeof localMap === 'object' ? localMap : {}),
  ]);
  for (const key of keys) {
    const l = localMap?.[key];
    const r = remoteMap?.[key];
    if (l && !r) out[key] = l;
    else if (!l && r) out[key] = r;
    else if (l && r) {
      out[key] = (Number(l.completedAt) || 0) >= (Number(r.completedAt) || 0) ? l : r;
    }
  }
  return out;
}

function mergeFlashcards(
  localMap: Record<string, FlashcardProgressRecord> | undefined,
  remoteMap: Record<string, FlashcardProgressRecord> | undefined,
): Record<string, FlashcardProgressRecord> {
  const out: Record<string, FlashcardProgressRecord> = {};
  const keys = new Set([
    ...Object.keys(remoteMap && typeof remoteMap === 'object' ? remoteMap : {}),
    ...Object.keys(localMap && typeof localMap === 'object' ? localMap : {}),
  ]);
  for (const key of keys) {
    const l = localMap?.[key];
    const r = remoteMap?.[key];
    if (l && !r) out[key] = l;
    else if (!l && r) out[key] = r;
    else if (l && r) {
      const lr = Number(l.reviews) || 0;
      const rr = Number(r.reviews) || 0;
      if (lr !== rr) {
        out[key] = lr > rr ? l : r;
      } else {
        out[key] = (Number(l.nextReviewAt) || 0) >= (Number(r.nextReviewAt) || 0) ? l : r;
      }
    }
  }
  return out;
}

function mergeGameStats(local?: GameStats, remote?: GameStats): GameStats {
  const l = local ?? DEFAULT_GAME_STATS;
  const r = remote ?? DEFAULT_GAME_STATS;
  return {
    chronoBest: Math.max(Number(l.chronoBest) || 0, Number(r.chronoBest) || 0),
    detectiveBest: Math.max(Number(l.detectiveBest) || 0, Number(r.detectiveBest) || 0),
    deduceWins: Math.max(Number(l.deduceWins) || 0, Number(r.deduceWins) || 0),
    archonWins: Math.max(Number(l.archonWins) || 0, Number(r.archonWins) || 0),
    archonEndings: uniqueStrings(l.archonEndings, r.archonEndings),
    playedGames: uniqueStrings(l.playedGames, r.playedGames) as GameStats['playedGames'],
    badges: uniqueStrings(l.badges, r.badges),
  };
}

function canonicalStringify(value: unknown): string {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((v) => canonicalStringify(v)).join(',')}]`;
  }
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalStringify(obj[k])}`).join(',')}}`;
}

export function mergeSophiaSnapshots(
  local: SophiaSnapshot,
  remote: SophiaSnapshot,
  includeAiConfig: boolean,
): { merged: SophiaSnapshot; changedFromRemote: boolean; appliedRemoteAiConfig: boolean } {
  const ls = local.studyState;
  const rs = remote.studyState;

  const mergedState: SophiaSyncableStudyState = {
    completedPhilosophers: uniqueStrings(ls.completedPhilosophers, rs.completedPhilosophers),
    bookmarkedPhilosophers: uniqueStrings(ls.bookmarkedPhilosophers, rs.bookmarkedPhilosophers),
    bookmarkedTerms: uniqueStrings(ls.bookmarkedTerms, rs.bookmarkedTerms),
    bookmarkedQuotes: mergeById(ls.bookmarkedQuotes, rs.bookmarkedQuotes),
    experimentResults: mergeExperimentResults(ls.experimentResults, rs.experimentResults),
    notes: mergeTimestampMap(ls.notes, rs.notes),
    solvedQuizzes: uniqueStrings(ls.solvedQuizzes, rs.solvedQuizzes),
    flashcardProgress: mergeFlashcards(ls.flashcardProgress, rs.flashcardProgress),
    completedReadings: uniqueStrings(ls.completedReadings, rs.completedReadings),
    readingAnnotations: mergeTimestampMap(ls.readingAnnotations, rs.readingAnnotations),
    customReadings: mergeById(ls.customReadings, rs.customReadings),
    gameStats: mergeGameStats(ls.gameStats, rs.gameStats),
    theme: ls.theme === 'dark' ? 'dark' : rs.theme === 'dark' ? 'dark' : 'light',
  };

  let mergedAiConfig: Record<string, unknown> | null | undefined;
  let appliedRemoteAiConfig = false;
  if (includeAiConfig) {
    const localHasKey = Boolean(
      local.aiConfig && typeof local.aiConfig.apiKey === 'string' && local.aiConfig.apiKey.trim(),
    );
    const remoteHasKey = Boolean(
      remote.aiConfig && typeof remote.aiConfig.apiKey === 'string' && remote.aiConfig.apiKey.trim(),
    );
    if (localHasKey) {
      mergedAiConfig = local.aiConfig;
    } else if (remoteHasKey) {
      mergedAiConfig = remote.aiConfig;
      appliedRemoteAiConfig = true;
    } else {
      mergedAiConfig = local.aiConfig ?? remote.aiConfig ?? null;
    }
  } else if (remote.aiConfig !== undefined) {
    // Preserve remote AI config untouched when this device opts out of syncing AI keys
    mergedAiConfig = remote.aiConfig;
  }

  const merged: SophiaSnapshot = {
    schemaVersion: 1,
    app: 'sophia',
    exportedAt: Date.now(),
    studyState: mergedState,
    ...(mergedAiConfig !== undefined ? { aiConfig: mergedAiConfig } : {}),
  };

  const stateChanged =
    canonicalStringify(mergedState) !== canonicalStringify(rs);
  const aiChanged =
    includeAiConfig &&
    canonicalStringify(mergedAiConfig ?? null) !== canonicalStringify(remote.aiConfig ?? null);

  return {
    merged,
    changedFromRemote: stateChanged || aiChanged,
    appliedRemoteAiConfig,
  };
}

export function readLocalAiConfig(): Record<string, unknown> | null {
  try {
    const raw = localStorage.getItem(AI_CONFIG_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export function writeLocalAiConfig(config: Record<string, unknown> | null): void {
  try {
    if (!config) return;
    localStorage.setItem(AI_CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // ignore storage errors
  }
}

async function fetchVault(
  url: string,
  method: 'GET' | 'PUT' | 'DELETE',
  authProof: string,
  body?: unknown,
): Promise<Response> {
  try {
    return await fetch(url, {
      method,
      headers: {
        'X-Sync-Auth': authProof,
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('无法连接至云同步服务，请检查网络或稍后再试。');
  }
}

export async function syncSophiaVault(
  profile: SyncProfile,
  localStudyState: SophiaSyncableStudyState,
): Promise<SyncResult> {
  const url = `${profile.endpoint}/api/v1/vault/${APP_ID}/${profile.vaultId}`;
  const localSnapshot: SophiaSnapshot = {
    schemaVersion: 1,
    app: 'sophia',
    exportedAt: Date.now(),
    studyState: localStudyState,
    ...(profile.includeAiConfig ? { aiConfig: readLocalAiConfig() } : {}),
  };

  let getRes: Response;
  try {
    getRes = await fetchVault(url, 'GET', profile.authProof);
  } catch (err) {
    throw err;
  }

  if (getRes.status === 401) {
    throw new Error('同步口令与云端空间不匹配，请核对空间名与口令。');
  }

  let remoteRecord: RemoteVaultRecord | null = null;
  if (getRes.status === 200) {
    remoteRecord = (await getRes.json()) as RemoteVaultRecord;
  } else if (getRes.status !== 404) {
    throw new Error(`云端拉取失败（HTTP ${getRes.status}），请稍后重试。`);
  }

  // Case 1: Remote vault does not exist yet -> upload local snapshot
  if (!remoteRecord) {
    const encrypted = await encryptPayload(localSnapshot, profile.encKeyJwk);
    const putRes = await fetchVault(url, 'PUT', profile.authProof, {
      version: 1,
      expectedRevision: 0,
      deviceId: profile.deviceId,
      iv: encrypted.iv,
      ciphertext: encrypted.ciphertext,
    });
    if (putRes.status === 401) {
      throw new Error('同步口令与云端空间不匹配，请核对空间名与口令。');
    }
    if (putRes.status === 413) {
      throw new Error('同步数据超过 2MB 上限，请清理部分自定义文本后重试。');
    }
    if (putRes.status === 200) {
      const okData = (await putRes.json()) as { revision: number; updatedAt: number };
      return {
        revision: okData.revision,
        updatedAt: okData.updatedAt,
        pushed: true,
        mergedState: localStudyState,
        mergedAiConfig: profile.includeAiConfig ? localSnapshot.aiConfig : undefined,
        appliedRemoteAiConfig: false,
      };
    }
    if (putRes.status === 409) {
      const conflictBody = (await putRes.json()) as { remote: RemoteVaultRecord | null };
      if (!conflictBody.remote) {
        throw new Error('云端版本冲突，请再次点击同步。');
      }
      remoteRecord = conflictBody.remote;
    } else {
      throw new Error(`云端创建空间失败（HTTP ${putRes.status}）。`);
    }
  }

  // Case 2: Remote vault exists -> decrypt, smart-merge, push if changed, retry on 409
  let currentRemote = remoteRecord;
  for (let attempt = 0; attempt < MAX_CONFLICT_RETRIES; attempt += 1) {
    const remoteSnapshot = await decryptPayload<SophiaSnapshot>(
      currentRemote.iv,
      currentRemote.ciphertext,
      profile.encKeyJwk,
    );
    const { merged, changedFromRemote, appliedRemoteAiConfig } = mergeSophiaSnapshots(
      localSnapshot,
      remoteSnapshot,
      profile.includeAiConfig,
    );

    if (appliedRemoteAiConfig && merged.aiConfig) {
      writeLocalAiConfig(merged.aiConfig);
    }

    if (!changedFromRemote) {
      return {
        revision: currentRemote.revision,
        updatedAt: currentRemote.updatedAt,
        pushed: false,
        mergedState: merged.studyState,
        mergedAiConfig: profile.includeAiConfig ? merged.aiConfig : undefined,
        appliedRemoteAiConfig,
      };
    }

    const encrypted = await encryptPayload(merged, profile.encKeyJwk);
    const putRes = await fetchVault(url, 'PUT', profile.authProof, {
      version: 1,
      expectedRevision: currentRemote.revision,
      deviceId: profile.deviceId,
      iv: encrypted.iv,
      ciphertext: encrypted.ciphertext,
    });

    if (putRes.status === 401) {
      throw new Error('同步口令与云端空间不匹配，请核对空间名与口令。');
    }
    if (putRes.status === 413) {
      throw new Error('同步数据超过 2MB 上限，请清理部分自定义文本后重试。');
    }
    if (putRes.status === 200) {
      const okData = (await putRes.json()) as { revision: number; updatedAt: number };
      return {
        revision: okData.revision,
        updatedAt: okData.updatedAt,
        pushed: true,
        mergedState: merged.studyState,
        mergedAiConfig: profile.includeAiConfig ? merged.aiConfig : undefined,
        appliedRemoteAiConfig,
      };
    }
    if (putRes.status === 409) {
      const conflictBody = (await putRes.json()) as { remote: RemoteVaultRecord | null };
      if (!conflictBody.remote) {
        throw new Error('云端版本冲突，请重试同步。');
      }
      currentRemote = conflictBody.remote;
      continue;
    }
    throw new Error(`云端写入失败（HTTP ${putRes.status}）。`);
  }

  throw new Error('检测到多端持续并发写入，请稍后重新点击同步。');
}

export async function deleteRemoteSophiaVault(profile: SyncProfile): Promise<void> {
  const url = `${profile.endpoint}/api/v1/vault/${APP_ID}/${profile.vaultId}`;
  const res = await fetchVault(url, 'DELETE', profile.authProof);
  if (res.status === 401) {
    throw new Error('同步口令与云端空间不匹配，无法删除云端副本。');
  }
  if (res.status !== 200 && res.status !== 404) {
    throw new Error(`删除云端副本失败（HTTP ${res.status}）。`);
  }
}
