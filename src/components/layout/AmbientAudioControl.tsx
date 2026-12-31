import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Cloud,
  Headphones,
  Mic,
  Pause,
  Play,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BGM_SCENES,
  getAudioSnapshot,
  getRankedVoices,
  isCloudTtsConfigured,
  naturalAudio,
  subscribeAudioState,
  TTS_PRESETS,
  type AudioSnapshot,
  type RankedVoice,
} from '../../services/naturalAudio';

const RATE_OPTIONS = [0.75, 0.85, 0.92, 1.0, 1.1];
const CLOUD_VOICES = ['nova', 'shimmer', 'alloy', 'echo', 'fable', 'onyx'];

export const AmbientAudioControl: React.FC = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [ttsOpen, setTtsOpen] = useState(false);
  const [snap, setSnap] = useState<AudioSnapshot>(() => getAudioSnapshot());
  const [voices, setVoices] = useState<RankedVoice[]>(() => getRankedVoices('zh-CN'));
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return subscribeAudioState(() => setSnap(getAudioSnapshot()));
  }, []);

  useEffect(() => {
    naturalAudio.syncBgmWithRoute(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const refresh = () => setVoices(getRankedVoices('zh-CN'));
    refresh();
    window.speechSynthesis.addEventListener?.('voiceschanged', refresh);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', refresh);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const active = snap.bgmPlaying || Boolean(snap.narratingId);
  const cloudReady = isCloudTtsConfigured(snap.tts);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition ${
          active
            ? 'border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] text-[var(--accent-gold)]'
            : 'border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]'
        }`}
        aria-label="书房场景配乐与自然人声朗读"
        aria-expanded={open}
        title={active ? '正在播放 · 点击打开音频控制台' : '书房场景配乐与自然人声'}
      >
        {snap.bgmPlaying ? (
          <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
            <span className="h-2 w-[2px] animate-pulse rounded-full bg-[var(--accent-gold)]" />
            <span className="h-3.5 w-[2px] animate-pulse rounded-full bg-[var(--accent-gold)] [animation-delay:120ms]" />
            <span className="h-2.5 w-[2px] animate-pulse rounded-full bg-[var(--accent-gold)] [animation-delay:240ms]" />
          </span>
        ) : (
          <Headphones className="h-3.5 w-3.5" />
        )}
        {snap.narratingId && (
          <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-sage)]" />
        )}
      </button>

      {open && (
        <div
          className="card-editorial animate-fade-up absolute right-0 top-10 z-50 w-[332px] max-w-[calc(100vw-2rem)] space-y-4 rounded-2xl p-4 text-xs"
          style={{ boxShadow: 'var(--shadow-popover)' }}
          role="dialog"
          aria-label="音频与自然人声控制台"
        >
          {/* Section 1: Flow Music Real BGM */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                <Headphones className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                <span>书房场景配乐</span>
                <span className="rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_14%,transparent)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent-gold)]">
                  Flow Music
                </span>
              </div>
              <button
                type="button"
                onClick={() => void naturalAudio.toggleBgm()}
                className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-gold)] px-2.5 py-1 text-[11px] font-semibold text-white transition hover:opacity-92"
              >
                {snap.bgmPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                {snap.bgmPlaying ? '暂停' : '播放'}
              </button>
            </div>

            <div className="space-y-1.5">
              {BGM_SCENES.map((scene) => {
                const selected = snap.bgmSceneId === scene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => void naturalAudio.setBgmScene(scene.id, true)}
                    className={`flex w-full items-start justify-between gap-2 rounded-xl border px-3 py-2 text-left transition ${
                      selected
                        ? 'border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_11%,var(--bg-surface))]'
                        : 'border-[var(--border-color)] bg-[var(--bg-page)]/70 hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: scene.accentVar }}
                        />
                        <span className="truncate">{scene.shortLabel}</span>
                        <span className="text-[10px] font-normal text-[var(--text-muted)]">
                          {scene.mood}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-[10px] text-[var(--text-muted)]">
                        {scene.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => naturalAudio.setBgmVolume(snap.bgmVolume > 0 ? 0 : 0.35)}
                className="text-[var(--text-secondary)] hover:text-[var(--accent-gold)]"
                aria-label="静音或恢复音量"
              >
                {snap.bgmVolume <= 0.01 ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={snap.bgmVolume}
                onChange={(e) => naturalAudio.setBgmVolume(Number(e.target.value))}
                className="h-1.5 flex-1 cursor-pointer accent-[var(--accent-gold)]"
                aria-label="背景音乐音量"
              />
              <span className="w-8 text-right tabular-nums text-[10px] text-[var(--text-muted)]">
                {Math.round(snap.bgmVolume * 100)}%
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-secondary)]">
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={snap.autoSwitchScene}
                  onChange={(e) => naturalAudio.setAutoSwitchScene(e.target.checked)}
                  className="accent-[var(--accent-gold)]"
                />
                <span>随页面自动推荐场景配乐</span>
              </label>
              {snap.bgmDucking && (
                <span className="rounded bg-[color-mix(in_srgb,var(--accent-sage)_15%,transparent)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent-sage)]">
                  朗读闪避中
                </span>
              )}
            </div>

            {snap.bgmError && (
              <p className="rounded-lg border border-[var(--accent-terracotta)]/35 bg-[color-mix(in_srgb,var(--accent-terracotta)_8%,var(--bg-surface))] px-2.5 py-1.5 text-[10px] text-[var(--accent-terracotta)]">
                {snap.bgmError}
              </p>
            )}
          </div>

          <hr className="border-[var(--border-color)]" />

          {/* Section 2: Natural Human Voice Narration */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                <Mic className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                <span>自然人声朗读</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (snap.narratingId === '__preview__') {
                    naturalAudio.stopNarration();
                  } else {
                    void naturalAudio.speakText(
                      '__preview__',
                      '未经审视的人生不值得过。请在宁静的书房中，倾听经典与思想的回响。',
                      'zh-CN',
                    );
                  }
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-sage)]/45 bg-[color-mix(in_srgb,var(--accent-sage)_10%,var(--bg-surface))] px-2.5 py-1 text-[10px] font-semibold text-[var(--accent-sage)] hover:border-[var(--accent-sage)]"
              >
                {snap.narratingId === '__preview__' ? (
                  <>
                    <Square className="h-2.5 w-2.5" /> 停止
                  </>
                ) : (
                  <>
                    <Play className="h-2.5 w-2.5" /> 试听人声
                  </>
                )}
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-medium text-[var(--text-muted)]">
                本地自然语音优先选择（当前：{cloudReady ? `云端 ${snap.tts.voice}` : '智能优选'}）
              </label>
              <select
                value={snap.preferredVoiceName}
                onChange={(e) => naturalAudio.setPreferredVoiceName(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1.5 text-[11px] text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                aria-label="选择朗读人声"
              >
                <option value="">自动优选最自然人声</option>
                {voices.slice(0, 24).map((rv) => (
                  <option key={rv.voice.name} value={rv.voice.name}>
                    [{rv.tierLabel}] {rv.voice.name} ({rv.voice.lang})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-medium text-[var(--text-muted)]">语速</span>
              <div className="flex gap-1">
                {RATE_OPTIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => naturalAudio.setSpeechRate(r)}
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-medium transition ${
                      Math.abs(snap.speechRate - r) < 0.01
                        ? 'bg-[var(--text-primary)] text-[var(--bg-page)]'
                        : 'border border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {r}x
                  </button>
                ))}
              </div>
            </div>

            {/* Optional BYOK Neural Cloud TTS */}
            <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/60">
              <button
                type="button"
                onClick={() => setTtsOpen((v) => !v)}
                className="flex w-full items-center justify-between px-3 py-2 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Cloud className="h-3 w-3 text-[var(--accent-ultramarine)]" />
                  云端真人级 TTS（可选 BYOK）
                  {cloudReady && (
                    <span className="rounded bg-[color-mix(in_srgb,var(--accent-sage)_18%,transparent)] px-1 text-[9px] font-semibold text-[var(--accent-sage)]">
                      已启用
                    </span>
                  )}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${ttsOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {ttsOpen && (
                <div className="space-y-2 border-t border-[var(--border-color)] p-3 text-[11px]">
                  <label className="flex items-center gap-2 text-[var(--text-primary)]">
                    <input
                      type="checkbox"
                      checked={snap.tts.enabled}
                      onChange={(e) =>
                        naturalAudio.updateCloudTtsConfig({ enabled: e.target.checked })
                      }
                      className="accent-[var(--accent-ultramarine)]"
                    />
                    <span>启用云端 TTS（音频自动缓存至本地）</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {TTS_PRESETS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() =>
                          naturalAudio.updateCloudTtsConfig({
                            enabled: true,
                            baseUrl: p.baseUrl,
                            model: p.model,
                            voice: p.voice,
                            useRelay: p.useRelay,
                          })
                        }
                        className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2 py-1 text-[10px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-ultramarine)] hover:text-[var(--accent-ultramarine)]"
                        title={p.hint}
                      >
                        一键填入：{p.label}
                      </button>
                    ))}
                  </div>
                  <label className="flex items-center gap-2 text-[10px] text-[var(--text-secondary)]">
                    <input
                      type="checkbox"
                      checked={snap.tts.useRelay}
                      onChange={(e) =>
                        naturalAudio.updateCloudTtsConfig({ useRelay: e.target.checked })
                      }
                      className="accent-[var(--accent-ultramarine)]"
                    />
                    <span>经 wisdom-sync 零密钥中继（解决浏览器 CORS 限制）</span>
                  </label>
                  <input
                    value={snap.tts.baseUrl}
                    onChange={(e) => naturalAudio.updateCloudTtsConfig({ baseUrl: e.target.value })}
                    placeholder="Base URL，如 https://api.openai.com/v1"
                    className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[11px]"
                  />
                  <input
                    type="password"
                    value={snap.tts.apiKey}
                    onChange={(e) => naturalAudio.updateCloudTtsConfig({ apiKey: e.target.value })}
                    placeholder="API Key（仅保存在本机浏览器）"
                    className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[11px]"
                  />
                  <div className="grid grid-cols-2 gap-1.5">
                    <input
                      value={snap.tts.model}
                      onChange={(e) => naturalAudio.updateCloudTtsConfig({ model: e.target.value })}
                      placeholder="模型如 gpt-4o-mini-tts"
                      className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2 py-1 text-[11px]"
                    />
                    <select
                      value={snap.tts.voice}
                      onChange={(e) => naturalAudio.updateCloudTtsConfig({ voice: e.target.value })}
                      className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2 py-1 text-[11px]"
                    >
                      {CLOUD_VOICES.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>
                  <p className="text-[10px] leading-relaxed text-[var(--text-muted)]">
                    兼容 OpenAI `/audio/speech` 接口；失败自动回退本地自然语音。macOS 可在「系统设置 → 辅助功能 → 朗读内容 → 系统声音」免费下载 Siri 中文增强语音。
                  </p>
                </div>
              )}
            </div>

            {snap.narratingError && (
              <p className="rounded-lg border border-[var(--accent-terracotta)]/35 bg-[color-mix(in_srgb,var(--accent-terracotta)_8%,var(--bg-surface))] px-2.5 py-1.5 text-[10px] text-[var(--accent-terracotta)]">
                {snap.narratingError}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
