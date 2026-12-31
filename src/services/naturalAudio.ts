/**
 * Pure real-audio BGM controller (Flow Music tracks) + Natural Human Voice Narration Engine.
 * Zero synthetic Web Audio oscillators or noise generators.
 *
 * Narration hierarchy:
 * 1. Optional BYOK Neural Cloud TTS (OpenAI-compatible /audio/speech, cached in IndexedDB)
 * 2. Smart-ranked local natural/neural browser voices with sentence-by-sentence breath pacing
 * Automatically ducks persistent scene BGM while narration speaks.
 */

export type BgmSceneId = 'study-library' | 'resonance-aegean' | 'nocturne-contemplation';

export interface BgmSceneMeta {
  id: BgmSceneId;
  label: string;
  shortLabel: string;
  description: string;
  mood: string;
  src: string;
  accentVar: string;
}

export const BGM_SCENES: BgmSceneMeta[] = [
  {
    id: 'study-library',
    label: '古典书房 · 细读冥思',
    shortLabel: '古典书房',
    description: '毛毡钢琴、温润大提琴与轻柔竖琴琶音（Flow Music）',
    mood: '66 BPM · 适合精读',
    src: './audio/bgm/study-library.mp3',
    accentVar: 'var(--accent-gold)',
  },
  {
    id: 'resonance-aegean',
    label: '爱琴晨曦 · 文明共振',
    shortLabel: '爱琴晨曦',
    description: '尼龙古典吉他、里拉竖琴与空气感弦乐铺底（Flow Music）',
    mood: '74 BPM · 适合漫游',
    src: './audio/bgm/resonance-aegean.mp3',
    accentVar: 'var(--accent-sage)',
  },
  {
    id: 'nocturne-contemplation',
    label: '夜雨书斋 · 深度思辨',
    shortLabel: '夜雨书斋',
    description: '深夜钢琴、低沉大提琴与窗外远雨微声（Flow Music）',
    mood: '60 BPM · 适合思考',
    src: './audio/bgm/nocturne-contemplation.mp3',
    accentVar: 'var(--accent-ultramarine)',
  },
];

export const BGM_SCENE_MAP: Record<BgmSceneId, BgmSceneMeta> = Object.fromEntries(
  BGM_SCENES.map((s) => [s.id, s]),
) as Record<BgmSceneId, BgmSceneMeta>;

export interface CloudTtsConfig {
  enabled: boolean;
  baseUrl: string;
  apiKey: string;
  model: string;
  voice: string;
}

export interface AudioPrefs {
  bgmSceneId: BgmSceneId;
  bgmVolume: number; // 0..1
  autoSwitchScene: boolean;
  preferredVoiceName: string; // empty = auto best natural voice
  speechRate: number; // 0.75..1.1
  tts: CloudTtsConfig;
}

export interface RankedVoice {
  voice: SpeechSynthesisVoice;
  score: number;
  tier: 'neural' | 'enhanced' | 'standard';
  tierLabel: string;
}

export interface AudioSnapshot {
  bgmPlaying: boolean;
  bgmSceneId: BgmSceneId;
  bgmVolume: number;
  bgmDucking: boolean;
  bgmError: string | null;
  autoSwitchScene: boolean;
  narratingId: string | null;
  narratingMode: 'cloud' | 'local' | null;
  narratingError: string | null;
  preferredVoiceName: string;
  speechRate: number;
  activeVoiceLabel: string;
  tts: CloudTtsConfig;
}

const PREFS_KEY = 'sophia_audio_prefs_v1';
const TTS_DB_NAME = 'sophia_tts_cache_v1';
const TTS_STORE_NAME = 'clips';

const DEFAULT_PREFS: AudioPrefs = {
  bgmSceneId: 'study-library',
  bgmVolume: 0.35,
  autoSwitchScene: true,
  preferredVoiceName: '',
  speechRate: 0.92,
  tts: {
    enabled: false,
    baseUrl: 'https://api.openai.com/v1',
    apiKey: '',
    model: 'gpt-4o-mini-tts',
    voice: 'nova',
  },
};

function loadPrefs(): AudioPrefs {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<AudioPrefs>;
    const validScene =
      parsed.bgmSceneId && parsed.bgmSceneId in BGM_SCENE_MAP
        ? parsed.bgmSceneId
        : DEFAULT_PREFS.bgmSceneId;
    const vol =
      typeof parsed.bgmVolume === 'number' && Number.isFinite(parsed.bgmVolume)
        ? Math.max(0, Math.min(1, parsed.bgmVolume))
        : DEFAULT_PREFS.bgmVolume;
    const rate =
      typeof parsed.speechRate === 'number' && Number.isFinite(parsed.speechRate)
        ? Math.max(0.7, Math.min(1.2, parsed.speechRate))
        : DEFAULT_PREFS.speechRate;
    return {
      bgmSceneId: validScene,
      bgmVolume: vol,
      autoSwitchScene:
        typeof parsed.autoSwitchScene === 'boolean'
          ? parsed.autoSwitchScene
          : DEFAULT_PREFS.autoSwitchScene,
      preferredVoiceName:
        typeof parsed.preferredVoiceName === 'string' ? parsed.preferredVoiceName : '',
      speechRate: rate,
      tts: {
        enabled: Boolean(parsed.tts?.enabled),
        baseUrl:
          typeof parsed.tts?.baseUrl === 'string' && parsed.tts.baseUrl.trim()
            ? parsed.tts.baseUrl.trim()
            : DEFAULT_PREFS.tts.baseUrl,
        apiKey: typeof parsed.tts?.apiKey === 'string' ? parsed.tts.apiKey : '',
        model:
          typeof parsed.tts?.model === 'string' && parsed.tts.model.trim()
            ? parsed.tts.model.trim()
            : DEFAULT_PREFS.tts.model,
        voice:
          typeof parsed.tts?.voice === 'string' && parsed.tts.voice.trim()
            ? parsed.tts.voice.trim()
            : DEFAULT_PREFS.tts.voice,
      },
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function savePrefs(prefs: AudioPrefs): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage errors
  }
}

export function suggestBgmForPath(pathname: string): BgmSceneId {
  const clean = pathname.toLowerCase();
  if (clean.startsWith('/reader')) return 'study-library';
  if (
    clean === '/' ||
    clean.startsWith('/resonance') ||
    clean.startsWith('/era') ||
    clean.startsWith('/lineage') ||
    clean.startsWith('/themes')
  ) {
    return 'resonance-aegean';
  }
  return 'nocturne-contemplation';
}

export function mapLangCode(lang?: string): string {
  if (!lang) return 'zh-CN';
  if (lang.includes('德')) return 'de-DE';
  if (lang.includes('法')) return 'fr-FR';
  if (lang.includes('希腊')) return 'el-GR';
  if (lang.includes('拉丁')) return 'it-IT';
  if (lang.includes('中') || lang.includes('汉') || lang.includes('zh')) return 'zh-CN';
  if (lang.includes('英') || lang.includes('en')) return 'en-US';
  return 'zh-CN';
}

function scoreVoice(voice: SpeechSynthesisVoice, targetLang: string): RankedVoice {
  const name = voice.name;
  const vLang = voice.lang.toLowerCase();
  const tLang = targetLang.toLowerCase();
  const tBase = tLang.split('-')[0];

  let score = 0;
  if (vLang === tLang) score += 60;
  else if (vLang.startsWith(tBase)) score += 35;

  // Prefer mainland Mandarin slightly when target is zh-CN
  if (tLang === 'zh-cn' && vLang === 'zh-cn') score += 18;

  let isTier1 = false;
  let isTier2 = false;
  if (/natural|neural|online|enhanced|premium|siri|wavenet|studio/i.test(name)) {
    score += 100;
    isTier1 = true;
  } else if (
    /google|xiaoxiao|xiaoyi|yunxi|yunyang|yunjian|yating|tingting|ting-ting|meijia|sinji|sin-ji|samantha|daniel|ava|zoe|allison|serena|moira|karen/i.test(
      name,
    )
  ) {
    score += 50;
    isTier2 = true;
  }

  if (/compact|espeak|fred|zarvox|albert|bells|boing|bubbles|cellos|whisper|bad news|good news/i.test(name)) {
    score -= 90;
  }
  if (!voice.localService) {
    score += 12;
  }

  const tier: RankedVoice['tier'] = isTier1 ? 'neural' : isTier2 ? 'enhanced' : 'standard';
  const tierLabel = isTier1 ? '神经自然' : isTier2 ? '高清' : '系统';
  return { voice, score, tier, tierLabel };
}

export function getRankedVoices(lang = 'zh-CN'): RankedVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const tLang = mapLangCode(lang).toLowerCase();
  const tBase = tLang.split('-')[0];
  let all: SpeechSynthesisVoice[] = [];
  try {
    all = window.speechSynthesis.getVoices();
  } catch {
    all = [];
  }
  const filtered = all.filter((v) => v.lang.toLowerCase().startsWith(tBase));
  const pool = filtered.length > 0 ? filtered : all;
  return pool.map((v) => scoreVoice(v, tLang)).sort((a, b) => b.score - a.score);
}

export function isCloudTtsConfigured(tts: CloudTtsConfig): boolean {
  return Boolean(tts.enabled && tts.baseUrl.trim() && tts.apiKey.trim() && tts.model.trim() && tts.voice.trim());
}

function splitIntoNaturalSentences(text: string): string[] {
  const cleaned = text
    .replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1')
    .replace(/[*_`#>]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return [];
  const parts = cleaned.match(/[^。！？；.!?\n]+[。！？；.!?\n]*/g) ?? [cleaned];
  const merged: string[] = [];
  let buf = '';
  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (buf.length + trimmed.length <= 160) {
      buf = buf ? `${buf} ${trimmed}` : trimmed;
    } else {
      if (buf) merged.push(buf);
      buf = trimmed;
    }
  }
  if (buf) merged.push(buf);
  return merged;
}

// ---------- IndexedDB Cache for Optional Cloud TTS ----------
function openTtsDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(TTS_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(TTS_STORE_NAME)) {
          db.createObjectStore(TTS_STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function hashKey(str: string): string {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `tts_${(h >>> 0).toString(16)}_${str.length}`;
}

async function getCachedClip(key: string): Promise<Blob | null> {
  const db = await openTtsDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(TTS_STORE_NAME, 'readonly');
      const req = tx.objectStore(TTS_STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result instanceof Blob ? req.result : null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function putCachedClip(key: string, blob: Blob): Promise<void> {
  const db = await openTtsDb();
  if (!db) return;
  try {
    const tx = db.transaction(TTS_STORE_NAME, 'readwrite');
    tx.objectStore(TTS_STORE_NAME).put(blob, key);
  } catch {
    // ignore cache write errors
  }
}

// ---------- Singleton Controller ----------
let prefs: AudioPrefs = loadPrefs();
let bgmAudio: HTMLAudioElement | null = null;
let bgmFadeRaf: number | null = null;
let bgmPlaying = false;
let bgmDucking = false;
let bgmError: string | null = null;

let narratingId: string | null = null;
let narratingMode: 'cloud' | 'local' | null = null;
let narratingError: string | null = null;
let sessionToken = 0;
let pauseTimer: number | null = null;
let cloudAudioEl: HTMLAudioElement | null = null;
let cloudObjectUrl: string | null = null;

const listeners = new Set<() => void>();

function getActiveVoiceLabel(): string {
  if (isCloudTtsConfigured(prefs.tts)) {
    return `云端 TTS · ${prefs.tts.voice}`;
  }
  const ranked = getRankedVoices('zh-CN');
  if (prefs.preferredVoiceName) {
    const found = ranked.find((r) => r.voice.name === prefs.preferredVoiceName);
    if (found) return `${found.voice.name}（${found.tierLabel}）`;
  }
  if (ranked[0]) return `${ranked[0].voice.name}（${ranked[0].tierLabel}）`;
  return '系统默认语音';
}

function buildSnapshot(): AudioSnapshot {
  return {
    bgmPlaying,
    bgmSceneId: prefs.bgmSceneId,
    bgmVolume: prefs.bgmVolume,
    bgmDucking,
    bgmError,
    autoSwitchScene: prefs.autoSwitchScene,
    narratingId,
    narratingMode,
    narratingError,
    preferredVoiceName: prefs.preferredVoiceName,
    speechRate: prefs.speechRate,
    activeVoiceLabel: getActiveVoiceLabel(),
    tts: { ...prefs.tts },
  };
}

let cachedSnapshot: AudioSnapshot = buildSnapshot();

function emit(): void {
  cachedSnapshot = buildSnapshot();
  listeners.forEach((fn) => fn());
}

export function subscribeAudioState(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getAudioSnapshot(): AudioSnapshot {
  return cachedSnapshot;
}

function ensureBgmElement(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!bgmAudio) {
    bgmAudio = new Audio();
    bgmAudio.loop = true;
    bgmAudio.preload = 'none';
    bgmAudio.volume = 0;
    bgmAudio.addEventListener('error', () => {
      bgmError = '当前场景音频未能加载，请稍后重试或切换其他场景。';
      bgmPlaying = false;
      emit();
    });
  }
  return bgmAudio;
}

function fadeBgmTo(targetVol: number, durationMs = 450, onDone?: () => void): void {
  const el = bgmAudio;
  if (!el) {
    onDone?.();
    return;
  }
  if (bgmFadeRaf !== null) {
    window.cancelAnimationFrame(bgmFadeRaf);
    bgmFadeRaf = null;
  }
  const startVol = el.volume;
  const clampedTarget = Math.max(0, Math.min(1, targetVol));
  const startTime = performance.now();

  const step = (now: number) => {
    const progress = Math.min(1, (now - startTime) / Math.max(1, durationMs));
    el.volume = startVol + (clampedTarget - startVol) * progress;
    if (progress < 1) {
      bgmFadeRaf = window.requestAnimationFrame(step);
    } else {
      bgmFadeRaf = null;
      onDone?.();
    }
  };
  bgmFadeRaf = window.requestAnimationFrame(step);
}

function effectiveBgmVolume(): number {
  return bgmDucking ? prefs.bgmVolume * 0.3 : prefs.bgmVolume;
}

export async function playBgm(sceneId?: BgmSceneId): Promise<void> {
  const el = ensureBgmElement();
  if (!el) return;
  bgmError = null;
  const targetId = sceneId ?? prefs.bgmSceneId;
  const meta = BGM_SCENE_MAP[targetId] ?? BGM_SCENES[0];
  if (targetId !== prefs.bgmSceneId) {
    prefs = { ...prefs, bgmSceneId: targetId };
    savePrefs(prefs);
  }
  const targetSrc = meta.src;
  const needsSwitch = !el.getAttribute('src') || el.getAttribute('src') !== targetSrc;

  try {
    if (needsSwitch) {
      el.src = targetSrc;
      el.load();
    }
    if (el.paused) {
      el.volume = 0;
    }
    await el.play();
    bgmPlaying = true;
    fadeBgmTo(effectiveBgmVolume(), 600);
    emit();
  } catch {
    bgmPlaying = false;
    bgmError = '浏览器拦截了自动播放，请再次点击播放按钮启动背景音乐。';
    emit();
  }
}

export function pauseBgm(): void {
  const el = bgmAudio;
  bgmPlaying = false;
  if (!el) {
    emit();
    return;
  }
  fadeBgmTo(0, 320, () => {
    if (!bgmPlaying) el.pause();
  });
  emit();
}

export async function toggleBgm(): Promise<void> {
  if (bgmPlaying) pauseBgm();
  else await playBgm();
}

export async function setBgmScene(sceneId: BgmSceneId, autoPlayIfPaused = false): Promise<void> {
  if (sceneId === prefs.bgmSceneId && (bgmPlaying || !autoPlayIfPaused)) return;
  const wasPlaying = bgmPlaying;
  prefs = { ...prefs, bgmSceneId: sceneId };
  savePrefs(prefs);
  emit();
  if (wasPlaying || autoPlayIfPaused) {
    await playBgm(sceneId);
  } else if (bgmAudio) {
    bgmAudio.src = BGM_SCENE_MAP[sceneId].src;
  }
}

export function setBgmVolume(volume: number): void {
  const clamped = Math.max(0, Math.min(1, volume));
  prefs = { ...prefs, bgmVolume: clamped };
  savePrefs(prefs);
  if (bgmPlaying && bgmAudio) {
    fadeBgmTo(effectiveBgmVolume(), 120);
  }
  emit();
}

export function setAutoSwitchScene(enabled: boolean): void {
  prefs = { ...prefs, autoSwitchScene: enabled };
  savePrefs(prefs);
  emit();
}

export function syncBgmWithRoute(pathname: string): void {
  if (!prefs.autoSwitchScene) return;
  const suggested = suggestBgmForPath(pathname);
  if (suggested === prefs.bgmSceneId) return;
  if (bgmPlaying) {
    void setBgmScene(suggested, false);
  } else {
    prefs = { ...prefs, bgmSceneId: suggested };
    savePrefs(prefs);
    emit();
  }
}

export function setPreferredVoiceName(name: string): void {
  prefs = { ...prefs, preferredVoiceName: name };
  savePrefs(prefs);
  emit();
}

export function setSpeechRate(rate: number): void {
  const clamped = Math.max(0.7, Math.min(1.2, rate));
  prefs = { ...prefs, speechRate: clamped };
  savePrefs(prefs);
  emit();
}

export function updateCloudTtsConfig(patch: Partial<CloudTtsConfig>): void {
  prefs = { ...prefs, tts: { ...prefs.tts, ...patch } };
  savePrefs(prefs);
  emit();
}

function setDucking(active: boolean): void {
  if (bgmDucking === active) return;
  bgmDucking = active;
  if (bgmPlaying && bgmAudio) {
    fadeBgmTo(effectiveBgmVolume(), active ? 250 : 550);
  }
  emit();
}

export function stopNarration(): void {
  sessionToken += 1;
  if (pauseTimer !== null) {
    window.clearTimeout(pauseTimer);
    pauseTimer = null;
  }
  if (cloudAudioEl) {
    try {
      cloudAudioEl.pause();
      cloudAudioEl.removeAttribute('src');
    } catch {
      // ignore
    }
    cloudAudioEl = null;
  }
  if (cloudObjectUrl) {
    URL.revokeObjectURL(cloudObjectUrl);
    cloudObjectUrl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  narratingId = null;
  narratingMode = null;
  setDucking(false);
  emit();
}

async function speakWithCloudTts(
  text: string,
  token: number,
  onComplete: () => void,
): Promise<boolean> {
  if (!isCloudTtsConfigured(prefs.tts)) return false;
  const cleanText = text.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1').trim();
  if (!cleanText) return false;

  const cacheKey = hashKey(`${prefs.tts.model}|${prefs.tts.voice}|${cleanText}`);
  let blob = await getCachedClip(cacheKey);

  if (!blob) {
    const base = prefs.tts.baseUrl.trim().replace(/\/+$/, '');
    const res = await fetch(`${base}/audio/speech`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${prefs.tts.apiKey.trim()}`,
      },
      body: JSON.stringify({
        model: prefs.tts.model.trim(),
        voice: prefs.tts.voice.trim(),
        input: cleanText.slice(0, 4000),
        speed: prefs.speechRate,
        response_format: 'mp3',
      }),
    });
    if (!res.ok) {
      throw new Error(`云端 TTS 返回 HTTP ${res.status}，已自动回退本地自然语音。`);
    }
    blob = await res.blob();
    void putCachedClip(cacheKey, blob);
  }

  if (token !== sessionToken) return true;

  cloudObjectUrl = URL.createObjectURL(blob);
  cloudAudioEl = new Audio(cloudObjectUrl);
  cloudAudioEl.playbackRate = 1.0;
  narratingMode = 'cloud';
  emit();

  return new Promise((resolve) => {
    const el = cloudAudioEl;
    if (!el) {
      resolve(false);
      return;
    }
    el.onended = () => {
      if (token === sessionToken) onComplete();
      resolve(true);
    };
    el.onerror = () => {
      resolve(false);
    };
    el.play().catch(() => resolve(false));
  });
}

function speakLocally(
  text: string,
  lang: string,
  token: number,
  onComplete: () => void,
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    narratingError = '当前浏览器不支持语音朗读，建议使用新版 Chrome / Safari / Edge。';
    stopNarration();
    return;
  }

  const targetLang = mapLangCode(lang);
  const sentences = splitIntoNaturalSentences(text);
  if (sentences.length === 0) {
    stopNarration();
    return;
  }

  narratingMode = 'local';
  const ranked = getRankedVoices(targetLang);
  const chosenVoice =
    (prefs.preferredVoiceName && targetLang.startsWith('zh')
      ? ranked.find((r) => r.voice.name === prefs.preferredVoiceName)?.voice
      : undefined) ?? ranked[0]?.voice;
  emit();

  const speakAt = (idx: number) => {
    if (token !== sessionToken) return;
    if (idx >= sentences.length) {
      onComplete();
      return;
    }
    const utter = new SpeechSynthesisUtterance(sentences[idx]);
    utter.lang = chosenVoice?.lang || targetLang;
    utter.rate = prefs.speechRate;
    utter.pitch = 1.0;
    if (chosenVoice) utter.voice = chosenVoice;

    utter.onend = () => {
      if (token !== sessionToken) return;
      if (idx + 1 < sentences.length) {
        pauseTimer = window.setTimeout(() => {
          pauseTimer = null;
          speakAt(idx + 1);
        }, 240);
      } else {
        onComplete();
      }
    };
    utter.onerror = (ev) => {
      if (token !== sessionToken) return;
      if (ev.error === 'canceled' || ev.error === 'interrupted') return;
      narratingError = '语音朗读被中断，可尝试在右上角音频面板切换其他自然人声。';
      stopNarration();
    };
    try {
      window.speechSynthesis.speak(utter);
    } catch {
      narratingError = '浏览器暂时无法启动语音朗读。';
      stopNarration();
    }
  };

  speakAt(0);
}

export async function speakText(
  id: string,
  text: string,
  lang = 'zh-CN',
  onEnded?: () => void,
): Promise<void> {
  if (narratingId === id) {
    stopNarration();
    return;
  }
  stopNarration();
  const token = sessionToken;
  narratingId = id;
  narratingError = null;
  setDucking(true);
  emit();

  const finish = () => {
    if (token !== sessionToken) return;
    narratingId = null;
    narratingMode = null;
    setDucking(false);
    emit();
    onEnded?.();
  };

  if (isCloudTtsConfigured(prefs.tts)) {
    try {
      const ok = await speakWithCloudTts(text, token, finish);
      if (ok) return;
    } catch (err) {
      if (token !== sessionToken) return;
      narratingError = err instanceof Error ? err.message : '云端 TTS 调用失败，已回退本地自然语音。';
      emit();
    }
  }

  if (token !== sessionToken) return;
  speakLocally(text, lang, token, finish);
}

export function speakQueue(
  items: { id: string; text: string; lang?: string }[],
  onActiveChange?: (id: string | null) => void,
): void {
  stopNarration();
  if (items.length === 0) return;
  const masterToken = sessionToken;

  const runAt = async (idx: number) => {
    if (masterToken !== sessionToken) return;
    if (idx >= items.length) {
      onActiveChange?.(null);
      return;
    }
    const item = items[idx];
    onActiveChange?.(item.id);
    narratingId = item.id;
    narratingError = null;
    setDucking(true);
    emit();

    const next = () => {
      if (masterToken !== sessionToken) return;
      if (idx + 1 < items.length) {
        pauseTimer = window.setTimeout(() => {
          pauseTimer = null;
          void runAt(idx + 1);
        }, 420);
      } else {
        narratingId = null;
        narratingMode = null;
        setDucking(false);
        onActiveChange?.(null);
        emit();
      }
    };

    if (isCloudTtsConfigured(prefs.tts)) {
      try {
        const ok = await speakWithCloudTts(item.text, masterToken, next);
        if (ok) return;
      } catch (err) {
        if (masterToken !== sessionToken) return;
        narratingError = err instanceof Error ? err.message : '云端 TTS 不可用，已回退本地自然语音。';
        emit();
      }
    }
    if (masterToken !== sessionToken) return;
    speakLocally(item.text, item.lang ?? 'zh-CN', masterToken, next);
  };

  void runAt(0);
}

export const naturalAudio = {
  playBgm,
  pauseBgm,
  toggleBgm,
  setBgmScene,
  setBgmVolume,
  setAutoSwitchScene,
  syncBgmWithRoute,
  setPreferredVoiceName,
  setSpeechRate,
  updateCloudTtsConfig,
  speakText,
  speakQueue,
  stopNarration,
  getRankedVoices,
  subscribeAudioState,
  getAudioSnapshot,
  isCloudTtsConfigured,
};
