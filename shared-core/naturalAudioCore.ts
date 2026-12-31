/**
 * shared-core/naturalAudioCore.ts — 双站共享三级流畅自然人声与实录音景内核
 * 通过 scripts/sync-shared.mjs 自动镜像至《爱智之径 · Sophia》与《道枢 · DaoShu》。
 *
 * 三级人声通道：
 * - L1 预渲染真·神经人声 MP3（命中 staticVoiceResolver(id) 时毫秒级直出，零 Key、零卡顿、离线可用）
 * - L2 可选 BYOK 云端真人级 TTS（支持一键模板：OpenAI / 硅基流动 CosyVoice / 阿里云百炼 / 自定义），
 *      支持 IndexedDB 永久缓存、可选经 wisdom-sync `/api/v1/tts` CORS 中继及下一段 prefetch() 无缝预取
 * - L3 修复后的本地自然语音兜底：
 *      - 修正评分：Neural / Natural / Siri / Enhanced / Premium / Online / Google 普通话严格高于基础版 Tingting
 *      - 取消 26 字逗号硬切碎片：按完整自然句连贯合并（<= 180 字），彻底消除机械顿挫
 */

export const TTS_RELAY_ENDPOINT = 'https://wisdom-sync.shuhai-math.workers.dev/api/v1/tts';

export interface CoreBgmSceneMeta {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  mood: string;
  src: string;
  accentVar: string;
}

export interface CloudTtsConfig {
  enabled: boolean;
  useRelay: boolean;
  baseUrl: string;
  apiKey: string;
  model: string;
  voice: string;
}

export interface CoreAudioPrefs {
  bgmSceneId: string;
  bgmVolume: number;
  autoSwitchScene: boolean;
  preferredVoiceName: string;
  speechRate: number;
  tts: CloudTtsConfig;
}

export interface RankedVoice {
  voice: SpeechSynthesisVoice;
  score: number;
  tier: 'neural' | 'enhanced' | 'standard';
  tierLabel: string;
}

export type NarrationMode = 'static' | 'cloud' | 'local' | null;

export interface CoreAudioSnapshot {
  bgmPlaying: boolean;
  bgmSceneId: string;
  bgmVolume: number;
  bgmDucking: boolean;
  bgmError: string | null;
  autoSwitchScene: boolean;
  narratingId: string | null;
  narratingMode: NarrationMode;
  narratingError: string | null;
  preferredVoiceName: string;
  speechRate: number;
  activeVoiceLabel: string;
  activeVoiceTier: 'static' | 'cloud' | 'neural' | 'enhanced' | 'standard';
  speechSupported: boolean;
  tts: CloudTtsConfig;
}

export type NarrationCadence = 'meditative' | 'reading' | 'dialogue';

export interface SpeakOptions {
  cadence?: NarrationCadence;
  rate?: number;
  lang?: string;
  onEnded?: () => void;
  onSentenceChange?: (sentence: string, index: number, total: number) => void;
}

export interface TtsPresetTemplate {
  id: string;
  label: string;
  baseUrl: string;
  model: string;
  voice: string;
  hint: string;
  useRelay: boolean;
}

export const TTS_PRESETS: TtsPresetTemplate[] = [
  {
    id: 'siliconflow',
    label: '硅基流动 CosyVoice',
    baseUrl: 'https://api.siliconflow.cn/v1',
    model: 'FunAudioLLM/CosyVoice2-0.5B',
    voice: 'FunAudioLLM/CosyVoice2-0.5B:anna',
    hint: '国内直连低延迟，中文自然度极高',
    useRelay: true,
  },
  {
    id: 'openai',
    label: 'OpenAI TTS',
    baseUrl: 'https://api.openai.com/v1',
    model: 'gpt-4o-mini-tts',
    voice: 'nova',
    hint: '多语种（含德/法/英/中）自然度俱佳',
    useRelay: true,
  },
];

export interface NaturalAudioEngineOptions {
  prefsKey: string;
  ttsDbName: string;
  scenes: CoreBgmSceneMeta[];
  defaultSceneId: string;
  defaultSpeechRate: number;
  defaultBgmVolume: number;
  suggestSceneForPath: (pathname: string) => string;
  /** 可选：若某段 id 已有预渲染静态神经人声 MP3，返回其 URL */
  staticVoiceResolver?: (id: string) => string | null;
}

export function cleanTextForSpeech(text: string): string {
  return text
    .replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1')
    .replace(/[*_`#>]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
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

/**
 * 修正后的自然人声评分：
 * - Neural / Natural / Siri / Enhanced / Premium / Online 神经音色最高优先级
 * - Chrome 云端 Google 普通话次之（显著高于旧版基础本地 Tingting）
 * - 只有带 Enhanced / Premium / Siri 标记的苹果语音才得高分；裸基础版 Tingting/Meijia 适度降权
 */
export function scoreSpeechVoice(voice: SpeechSynthesisVoice, targetLang = 'zh-CN'): RankedVoice {
  const name = voice.name;
  const vLang = voice.lang.toLowerCase();
  const tLang = targetLang.toLowerCase();
  const tBase = tLang.split('-')[0];

  let score = 0;
  if (vLang === tLang) score += 60;
  else if (vLang.startsWith(tBase)) score += 35;

  if (tLang === 'zh-cn' && vLang === 'zh-cn') score += 20;

  let isTier1 = false;
  let isTier2 = false;
  const isPremiumFlag = /natural|neural|online|enhanced|premium|siri|wavenet|studio/i.test(name);

  if (isPremiumFlag) {
    score += 140;
    isTier1 = true;
  } else if (/google/i.test(name) && !voice.localService) {
    // Chrome 云端 Google 普通话远比旧版 macOS 基础版 Tingting 流畅
    score += 105;
    isTier2 = true;
  } else if (/xiaoxiao|xiaoyi|yunxi|yunyang|yunjian|yunxia|yating|kangkang|yaoyao/i.test(name)) {
    score += 95;
    isTier2 = true;
  } else if (/google|samantha|daniel|ava|zoe|allison|serena|moira|karen/i.test(name)) {
    score += 70;
    isTier2 = true;
  } else if (/tingting|ting-ting|meijia|sinji|sin-ji/i.test(name)) {
    // 基础未增强版 applesauce 机械音：保底可用但不抢占 Google / Neural 位置
    score += 28;
  }

  if (/compact|espeak|fred|zarvox|albert|bells|boing|bubbles|cellos|whisper|bad news|good news/i.test(name)) {
    score -= 95;
  }
  if (!voice.localService) {
    score += 18;
  }

  const tier: RankedVoice['tier'] = isTier1 ? 'neural' : isTier2 ? 'enhanced' : 'standard';
  const tierLabel = isTier1 ? '神经自然' : isTier2 ? '流畅云端' : '系统基础';
  return { voice, score, tier, tierLabel };
}

/**
 * 取消 26 字逗号硬切碎片：按完整自然句合并，保证整句抑扬顿挫连贯流畅
 */
export function splitNaturalParagraphs(text: string, maxChunkLen = 180): string[] {
  const cleaned = cleanTextForSpeech(text);
  if (!cleaned) return [];
  const parts = cleaned.match(/[^。！？；.!?\n]+[。！？；.!?\n]*/g) ?? [cleaned];
  const merged: string[] = [];
  let buf = '';
  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (buf && buf.length + trimmed.length <= maxChunkLen) {
      buf = `${buf}${trimmed}`;
    } else {
      if (buf) merged.push(buf);
      buf = trimmed;
    }
  }
  if (buf) merged.push(buf);
  return merged;
}

export function isCloudTtsConfigured(tts: CloudTtsConfig): boolean {
  return Boolean(
    tts.enabled && tts.baseUrl.trim() && tts.apiKey.trim() && tts.model.trim() && tts.voice.trim(),
  );
}

function hashKey(str: string): string {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `tts_${(h >>> 0).toString(16)}_${str.length}`;
}

export function createNaturalAudioEngine(options: NaturalAudioEngineOptions) {
  const sceneMap = new Map(options.scenes.map((s) => [s.id, s]));
  const TTS_STORE_NAME = 'clips';

  const DEFAULT_PREFS: CoreAudioPrefs = {
    bgmSceneId: options.defaultSceneId,
    bgmVolume: options.defaultBgmVolume,
    autoSwitchScene: true,
    preferredVoiceName: '',
    speechRate: options.defaultSpeechRate,
    tts: {
      enabled: false,
      useRelay: true,
      baseUrl: 'https://api.siliconflow.cn/v1',
      apiKey: '',
      model: 'FunAudioLLM/CosyVoice2-0.5B',
      voice: 'FunAudioLLM/CosyVoice2-0.5B:anna',
    },
  };

  function loadPrefs(): CoreAudioPrefs {
    if (typeof window === 'undefined') return DEFAULT_PREFS;
    try {
      const raw = window.localStorage.getItem(options.prefsKey);
      if (!raw) return DEFAULT_PREFS;
      const parsed = JSON.parse(raw) as Partial<CoreAudioPrefs>;
      const validScene =
        parsed.bgmSceneId && sceneMap.has(parsed.bgmSceneId)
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
          useRelay:
            typeof parsed.tts?.useRelay === 'boolean'
              ? parsed.tts.useRelay
              : DEFAULT_PREFS.tts.useRelay,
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

  function savePrefs(next: CoreAudioPrefs): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(options.prefsKey, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  function openTtsDb(): Promise<IDBDatabase | null> {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      return Promise.resolve(null);
    }
    return new Promise((resolve) => {
      try {
        const req = window.indexedDB.open(options.ttsDbName, 1);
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

  async function clearCloudTtsCache(): Promise<void> {
    const db = await openTtsDb();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(TTS_STORE_NAME, 'readwrite');
        tx.objectStore(TTS_STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  async function getCloudTtsCacheCount(): Promise<number> {
    const db = await openTtsDb();
    if (!db) return 0;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(TTS_STORE_NAME, 'readonly');
        const req = tx.objectStore(TTS_STORE_NAME).count();
        req.onsuccess = () => resolve(typeof req.result === 'number' ? req.result : 0);
        req.onerror = () => resolve(0);
      } catch {
        resolve(0);
      }
    });
  }

  function isSpeechSupported(): boolean {
    return (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined'
    );
  }

  function getRankedVoices(lang = 'zh-CN'): RankedVoice[] {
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
    return pool.map((v) => scoreSpeechVoice(v, tLang)).sort((a, b) => b.score - a.score);
  }

  let prefs: CoreAudioPrefs = loadPrefs();
  let bgmAudio: HTMLAudioElement | null = null;
  let bgmFadeRaf: number | null = null;
  let bgmPlaying = false;
  let bgmDucking = false;
  let bgmError: string | null = null;

  let narratingId: string | null = null;
  let narratingMode: NarrationMode = null;
  let narratingError: string | null = null;
  let sessionToken = 0;
  let pauseTimer: number | null = null;
  let activeAudioEl: HTMLAudioElement | null = null;
  let activeObjectUrl: string | null = null;
  const inflightPrefetch = new Set<string>();
  const listeners = new Set<() => void>();

  function getActiveVoiceInfo(): {
    label: string;
    tier: CoreAudioSnapshot['activeVoiceTier'];
  } {
    if (isCloudTtsConfigured(prefs.tts)) {
      const shortVoice = prefs.tts.voice.split(':').pop() || prefs.tts.voice;
      return { label: `云端真人 · ${shortVoice}`, tier: 'cloud' };
    }
    const ranked = getRankedVoices('zh-CN');
    if (prefs.preferredVoiceName) {
      const found = ranked.find((r) => r.voice.name === prefs.preferredVoiceName);
      if (found) return { label: `${found.voice.name}（${found.tierLabel}）`, tier: found.tier };
    }
    if (ranked[0]) {
      return { label: `${ranked[0].voice.name}（${ranked[0].tierLabel}）`, tier: ranked[0].tier };
    }
    return { label: '系统默认语音', tier: 'standard' };
  }

  function buildSnapshot(): CoreAudioSnapshot {
    const voiceInfo = getActiveVoiceInfo();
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
      activeVoiceLabel: voiceInfo.label,
      activeVoiceTier: voiceInfo.tier,
      speechSupported:
        isSpeechSupported() || isCloudTtsConfigured(prefs.tts) || Boolean(options.staticVoiceResolver),
      tts: { ...prefs.tts },
    };
  }

  let cachedSnapshot: CoreAudioSnapshot = buildSnapshot();

  function emit(): void {
    cachedSnapshot = buildSnapshot();
    listeners.forEach((fn) => fn());
  }

  function ensureBgmElement(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!bgmAudio) {
      bgmAudio = new Audio();
      bgmAudio.loop = true;
      bgmAudio.preload = 'none';
      bgmAudio.volume = 0;
      bgmAudio.addEventListener('error', () => {
        bgmError = '当前场景音频未能加载，请稍后重试或切换其他音轨。';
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
    return bgmDucking ? prefs.bgmVolume * 0.28 : prefs.bgmVolume;
  }

  async function playBgm(sceneId?: string): Promise<void> {
    const el = ensureBgmElement();
    if (!el) return;
    bgmError = null;
    const targetId = sceneId ?? prefs.bgmSceneId;
    const meta = sceneMap.get(targetId) ?? options.scenes[0];
    if (!meta) return;
    if (meta.id !== prefs.bgmSceneId) {
      prefs = { ...prefs, bgmSceneId: meta.id };
      savePrefs(prefs);
    }
    const needsSwitch = !el.getAttribute('src') || el.getAttribute('src') !== meta.src;
    try {
      if (needsSwitch) {
        el.src = meta.src;
        el.load();
      }
      if (el.paused) el.volume = 0;
      await el.play();
      bgmPlaying = true;
      fadeBgmTo(effectiveBgmVolume(), 600);
      emit();
    } catch {
      bgmPlaying = false;
      bgmError = '浏览器拦截了自动播放，请轻点播放按钮启动背景音乐。';
      emit();
    }
  }

  function pauseBgm(): void {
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

  async function toggleBgm(): Promise<void> {
    if (bgmPlaying) pauseBgm();
    else await playBgm();
  }

  async function setBgmScene(sceneId: string, autoPlayIfPaused = false): Promise<void> {
    if (!sceneMap.has(sceneId)) return;
    if (sceneId === prefs.bgmSceneId && (bgmPlaying || !autoPlayIfPaused)) return;
    const wasPlaying = bgmPlaying;
    prefs = { ...prefs, bgmSceneId: sceneId };
    savePrefs(prefs);
    emit();
    if (wasPlaying || autoPlayIfPaused) {
      await playBgm(sceneId);
    } else if (bgmAudio) {
      bgmAudio.src = sceneMap.get(sceneId)!.src;
    }
  }

  function setBgmVolume(volume: number): void {
    prefs = { ...prefs, bgmVolume: Math.max(0, Math.min(1, volume)) };
    savePrefs(prefs);
    if (bgmPlaying && bgmAudio) fadeBgmTo(effectiveBgmVolume(), 120);
    emit();
  }

  function setAutoSwitchScene(enabled: boolean): void {
    prefs = { ...prefs, autoSwitchScene: enabled };
    savePrefs(prefs);
    emit();
  }

  function notifyRouteChange(pathname: string): void {
    if (!prefs.autoSwitchScene) return;
    const suggested = options.suggestSceneForPath(pathname);
    if (!sceneMap.has(suggested) || suggested === prefs.bgmSceneId) return;
    if (bgmPlaying) {
      void setBgmScene(suggested, false);
    } else {
      prefs = { ...prefs, bgmSceneId: suggested };
      savePrefs(prefs);
      emit();
    }
  }

  function setPreferredVoiceName(name: string): void {
    prefs = { ...prefs, preferredVoiceName: name };
    savePrefs(prefs);
    emit();
  }

  function setSpeechRate(rate: number): void {
    prefs = { ...prefs, speechRate: Math.max(0.7, Math.min(1.2, rate)) };
    savePrefs(prefs);
    emit();
  }

  function updateCloudTtsConfig(patch: Partial<CloudTtsConfig>): void {
    prefs = { ...prefs, tts: { ...prefs.tts, ...patch } };
    savePrefs(prefs);
    emit();
  }

  function setDucking(active: boolean): void {
    if (bgmDucking === active) return;
    bgmDucking = active;
    if (bgmPlaying && bgmAudio) {
      fadeBgmTo(effectiveBgmVolume(), active ? 250 : 580);
    }
    emit();
  }

  function stopNarration(): void {
    sessionToken += 1;
    if (pauseTimer !== null) {
      window.clearTimeout(pauseTimer);
      pauseTimer = null;
    }
    if (activeAudioEl) {
      try {
        activeAudioEl.pause();
        activeAudioEl.removeAttribute('src');
      } catch {
        // ignore
      }
      activeAudioEl = null;
    }
    if (activeObjectUrl) {
      URL.revokeObjectURL(activeObjectUrl);
      activeObjectUrl = null;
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

  async function fetchCloudTtsBlob(cleanText: string, rate: number): Promise<Blob> {
    const cacheKey = hashKey(`${prefs.tts.model}|${prefs.tts.voice}|${cleanText}`);
    const existing = await getCachedClip(cacheKey);
    if (existing) return existing;

    const base = prefs.tts.baseUrl.trim().replace(/\/+$/, '');
    const targetUrl = `${base}/audio/speech`;
    const bodyObj = {
      model: prefs.tts.model.trim(),
      voice: prefs.tts.voice.trim(),
      input: cleanText.slice(0, 4000),
      speed: Math.max(0.75, Math.min(1.25, rate)),
      response_format: 'mp3',
    };

    const res = prefs.tts.useRelay
      ? await fetch(TTS_RELAY_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${prefs.tts.apiKey.trim()}`,
          },
          body: JSON.stringify({ targetUrl, body: bodyObj }),
        })
      : await fetch(targetUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${prefs.tts.apiKey.trim()}`,
          },
          body: JSON.stringify(bodyObj),
        });

    if (!res.ok) {
      throw new Error(`云端 TTS 返回 HTTP ${res.status}，已自动回退本地自然语音。`);
    }
    const blob = await res.blob();
    if (blob.size < 256) {
      throw new Error('云端 TTS 返回空音频，已自动回退本地自然语音。');
    }
    void putCachedClip(cacheKey, blob);
    return blob;
  }

  async function playBlobOrUrl(
    src: string,
    mode: 'static' | 'cloud',
    rate: number,
    token: number,
    onComplete: () => void,
    isObjectUrl = false,
  ): Promise<boolean> {
    if (token !== sessionToken) {
      if (isObjectUrl) URL.revokeObjectURL(src);
      return true;
    }
    if (isObjectUrl) activeObjectUrl = src;
    activeAudioEl = new Audio(src);
    activeAudioEl.playbackRate = mode === 'static' ? Math.max(0.8, Math.min(1.25, rate)) : 1.0;
    narratingMode = mode;
    emit();

    return new Promise((resolve) => {
      const el = activeAudioEl;
      if (!el) {
        resolve(false);
        return;
      }
      el.onended = () => {
        if (token === sessionToken) onComplete();
        resolve(true);
      };
      el.onerror = () => resolve(false);
      el.play().catch(() => resolve(false));
    });
  }

  function speakLocally(
    text: string,
    cadence: NarrationCadence,
    rate: number,
    lang: string,
    token: number,
    onComplete: () => void,
    onSentenceChange?: (sentence: string, index: number, total: number) => void,
  ): void {
    if (!isSpeechSupported()) {
      narratingError = '当前浏览器暂不支持本地语音，建议使用新版 Chrome / Safari 或配置云端 TTS。';
      stopNarration();
      return;
    }

    const targetLang = mapLangCode(lang);
    const chunks = splitNaturalParagraphs(text, 180);
    if (chunks.length === 0) {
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
      if (idx >= chunks.length) {
        onComplete();
        return;
      }
      const chunk = chunks[idx];
      onSentenceChange?.(chunk, idx, chunks.length);
      const utter = new SpeechSynthesisUtterance(chunk);
      utter.lang = chosenVoice?.lang || targetLang;
      utter.rate = Math.max(0.7, Math.min(1.25, rate));
      utter.pitch = cadence === 'meditative' ? 0.97 : 1.0;
      utter.volume = 0.95;
      if (chosenVoice) utter.voice = chosenVoice;

      utter.onend = () => {
        if (token !== sessionToken) return;
        if (idx + 1 < chunks.length) {
          pauseTimer = window.setTimeout(() => {
            pauseTimer = null;
            speakAt(idx + 1);
          }, cadence === 'meditative' ? 280 : 140);
        } else {
          onComplete();
        }
      };
      utter.onerror = (ev) => {
        if (token !== sessionToken) return;
        if (ev.error === 'canceled' || ev.error === 'interrupted') return;
        narratingError = '本地语音播报中断，可在右上角音频控台切换音色或配置云端 TTS。';
        stopNarration();
      };
      try {
        window.speechSynthesis.speak(utter);
      } catch {
        narratingError = '浏览器暂时无法启动语音播报。';
        stopNarration();
      }
    };

    speakAt(0);
  }

  /**
   * 后台无缝预取下一段音频（L1 静态 MP3 预热浏览器缓存 / L2 云端 TTS 写入 IndexedDB）
   */
  function prefetch(id: string, text: string, opts: { rate?: number } = {}): void {
    const staticUrl = options.staticVoiceResolver?.(id);
    if (staticUrl) {
      if (inflightPrefetch.has(staticUrl)) return;
      inflightPrefetch.add(staticUrl);
      void fetch(staticUrl).finally(() => inflightPrefetch.delete(staticUrl));
      return;
    }
    if (!isCloudTtsConfigured(prefs.tts)) return;
    const clean = cleanTextForSpeech(text);
    if (!clean) return;
    const key = hashKey(`${prefs.tts.model}|${prefs.tts.voice}|${clean}`);
    if (inflightPrefetch.has(key)) return;
    inflightPrefetch.add(key);
    void fetchCloudTtsBlob(clean, opts.rate ?? prefs.speechRate)
      .catch(() => {
        // silent prefetch failure
      })
      .finally(() => inflightPrefetch.delete(key));
  }

  async function speak(id: string, text: string, opts: SpeakOptions = {}): Promise<void> {
    if (narratingId === id) {
      stopNarration();
      return;
    }
    stopNarration();
    const token = sessionToken;
    const cadence: NarrationCadence = opts.cadence ?? 'reading';
    const effectiveRate = opts.rate ?? prefs.speechRate;
    const lang = opts.lang ?? 'zh-CN';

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
      opts.onEnded?.();
    };

    // L1: 预渲染静态真·神经人声 MP3（优先零延迟直出）
    const staticUrl = options.staticVoiceResolver?.(id);
    if (staticUrl) {
      const ok = await playBlobOrUrl(staticUrl, 'static', opts.rate ?? 1.0, token, finish, false);
      if (ok || token !== sessionToken) return;
    }

    // L2: 可选 BYOK 云端真人级 TTS（自动 IndexedDB 缓存）
    if (isCloudTtsConfigured(prefs.tts)) {
      try {
        const clean = cleanTextForSpeech(text);
        if (clean) {
          const blob = await fetchCloudTtsBlob(clean, effectiveRate);
          const url = URL.createObjectURL(blob);
          const ok = await playBlobOrUrl(url, 'cloud', effectiveRate, token, finish, true);
          if (ok || token !== sessionToken) return;
        }
      } catch (err) {
        if (token !== sessionToken) return;
        narratingError =
          err instanceof Error ? err.message : '云端 TTS 不可用，已回退本地自然语音。';
        emit();
      }
    }

    // L3: 修复后的本地自然语音兜底（整句连贯）
    if (token !== sessionToken) return;
    speakLocally(text, cadence, effectiveRate, lang, token, finish, opts.onSentenceChange);
  }

  async function playNarration(id: string, text: string, opts: SpeakOptions = {}): Promise<void> {
    stopNarration();
    return speak(id, text, opts);
  }

  function speakQueue(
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

      // 预取下一段实现无缝衔接
      if (idx + 1 < items.length) {
        prefetch(items[idx + 1].id, items[idx + 1].text);
      }

      const next = () => {
        if (masterToken !== sessionToken) return;
        if (idx + 1 < items.length) {
          pauseTimer = window.setTimeout(() => {
            pauseTimer = null;
            void runAt(idx + 1);
          }, 260);
        } else {
          narratingId = null;
          narratingMode = null;
          setDucking(false);
          onActiveChange?.(null);
          emit();
        }
      };

      const staticUrl = options.staticVoiceResolver?.(item.id);
      if (staticUrl) {
        const ok = await playBlobOrUrl(staticUrl, 'static', 1.0, masterToken, next, false);
        if (ok || masterToken !== sessionToken) return;
      }

      if (isCloudTtsConfigured(prefs.tts)) {
        try {
          const clean = cleanTextForSpeech(item.text);
          if (clean) {
            const blob = await fetchCloudTtsBlob(clean, prefs.speechRate);
            const url = URL.createObjectURL(blob);
            const ok = await playBlobOrUrl(url, 'cloud', prefs.speechRate, masterToken, next, true);
            if (ok || masterToken !== sessionToken) return;
          }
        } catch (err) {
          if (masterToken !== sessionToken) return;
          narratingError =
            err instanceof Error ? err.message : '云端 TTS 不可用，已回退本地自然语音。';
          emit();
        }
      }

      if (masterToken !== sessionToken) return;
      speakLocally(item.text, 'reading', prefs.speechRate, item.lang ?? 'zh-CN', masterToken, next);
    };

    void runAt(0);
  }

  return {
    playBgm,
    pauseBgm,
    toggleBgm,
    setBgmScene,
    setBgmVolume,
    setAutoSwitchScene,
    notifyRouteChange,
    syncBgmWithRoute: notifyRouteChange,
    setPreferredVoiceName,
    setSpeechRate,
    updateCloudTtsConfig,
    clearCloudTtsCache,
    getCloudTtsCacheCount,
    prefetch,
    speak,
    speakText: (id: string, text: string, lang = 'zh-CN', onEnded?: () => void) =>
      speak(id, text, { lang, onEnded, cadence: 'reading' }),
    playNarration,
    speakQueue,
    stopNarration,
    getRankedVoices,
    getRankedChineseVoices: () => getRankedVoices('zh-CN'),
    subscribeAudioState: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getAudioSnapshot: () => cachedSnapshot,
    isCloudTtsConfigured,
  };
}
