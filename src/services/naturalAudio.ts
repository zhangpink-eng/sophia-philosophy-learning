/**
 * 《爱智之径 · Sophia》音频薄封装 — 复用 shared-core/naturalAudioCore.ts
 */
import {
  createNaturalAudioEngine,
  isCloudTtsConfigured,
  mapLangCode,
  TTS_PRESETS,
  type CloudTtsConfig,
  type CoreAudioSnapshot,
  type CoreBgmSceneMeta,
  type RankedVoice,
  type SpeakOptions,
} from '../shared-core/naturalAudioCore';

export type BgmSceneId = 'study-library' | 'resonance-aegean' | 'nocturne-contemplation';
export type AudioSnapshot = CoreAudioSnapshot;
export type { CloudTtsConfig, RankedVoice, SpeakOptions };
export { isCloudTtsConfigured, mapLangCode, TTS_PRESETS };

export interface BgmSceneMeta extends CoreBgmSceneMeta {
  id: BgmSceneId;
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

export const naturalAudio = createNaturalAudioEngine({
  prefsKey: 'sophia_audio_prefs_v1',
  ttsDbName: 'sophia_tts_cache_v1',
  scenes: BGM_SCENES,
  defaultSceneId: 'study-library',
  defaultSpeechRate: 0.92,
  defaultBgmVolume: 0.35,
  suggestSceneForPath: suggestBgmForPath,
});

export const {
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
  clearCloudTtsCache,
  getCloudTtsCacheCount,
  prefetch,
  speak,
  speakText,
  speakQueue,
  stopNarration,
  getRankedVoices,
  subscribeAudioState,
  getAudioSnapshot,
} = naturalAudio;
