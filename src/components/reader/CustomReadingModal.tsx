import React, { useEffect, useState } from 'react';
import { BookPlus, FileText, Loader2, Settings2, Sparkles, X } from 'lucide-react';
import type { ClassicReading } from '../../types/philosophy';
import { isAiConfigured, loadAiConfig, type AiConfig } from '../../services/aiClient';
import {
  createOfflineCustomReading,
  generateCustomReadingWithAi,
} from '../../services/readingGenerator';
import { AiSettingsModal } from '../agora/AiSettingsModal';

interface Props {
  open: boolean;
  onClose: () => void;
  onCreated: (reading: ClassicReading) => void;
  prefill?: {
    title?: string;
    author?: string;
    angle?: string;
    echoKey?: string;
  } | null;
}

const PRESET_TOPICS = [
  { query: '《社会契约论》卷一：人生而自由与公意', author: '卢梭' },
  { query: '《伦理学》第一部分：神即自然与唯一实体', author: '斯宾诺莎' },
  { query: '《沉思录》卷二：专注当下与面对无常', author: '马可·奥勒留' },
  { query: '《庄子·齐物论》：庄周梦蝶与物化视角', author: '庄子' },
  { query: '《利维坦》第十三章：自然状态与社会契约', author: '霍布斯' },
  { query: '《规训与惩罚》全景敞视主义核心精析', author: '福柯' },
];

export const CustomReadingModal: React.FC<Props> = ({ open, onClose, onCreated, prefill }) => {
  const [config, setConfig] = useState<AiConfig>(() => loadAiConfig());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mode, setMode] = useState<'ai' | 'offline'>('ai');

  // AI mode fields
  const [query, setQuery] = useState('');
  const [authorHint, setAuthorHint] = useState('');
  const [pastedText, setPastedText] = useState('');
  const [passageCount, setPassageCount] = useState<3 | 4>(3);
  const [sourceEchoKey, setSourceEchoKey] = useState<string | undefined>(undefined);

  // Offline mode fields
  const [offWorkTitle, setOffWorkTitle] = useState('');
  const [offTitle, setOffTitle] = useState('');
  const [offAuthor, setOffAuthor] = useState('');
  const [offLang, setOffLang] = useState('中文');
  const [offRawText, setOffRawText] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !prefill?.title) return;
    const baseQuery = prefill.angle
      ? `${prefill.title}（哲学切入：${prefill.angle}）`
      : prefill.title;
    setQuery(baseQuery);
    setAuthorHint(prefill.author ?? '');
    setOffWorkTitle(prefill.title);
    setOffAuthor(prefill.author ?? '');
    setSourceEchoKey(prefill.echoKey || undefined);
    setMode('ai');
    setError(null);
  }, [open, prefill]);

  if (!open) return null;

  const live = isAiConfigured(config);

  const handleAiGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setError('请输入书名、章节或想精读的哲学主题。');
      return;
    }
    if (!live) {
      setSettingsOpen(true);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const reading = await generateCustomReadingWithAi(config, {
        query,
        authorHint,
        pastedText,
        passageCount,
      });
      if (sourceEchoKey) {
        reading.sourceEchoKey = sourceEchoKey;
        reading.category = 'resonance';
      }
      onCreated(reading);
      setQuery('');
      setAuthorHint('');
      setPastedText('');
      setSourceEchoKey(undefined);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : '生成精读片段失败，请重试。');
    } finally {
      setLoading(false);
    }
  };

  const handleOfflineCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const reading = createOfflineCustomReading({
        workTitle: offWorkTitle,
        title: offTitle,
        authorName: offAuthor,
        originalLang: offLang,
        rawText: offRawText,
      });
      if (sourceEchoKey) {
        reading.sourceEchoKey = sourceEchoKey;
        reading.category = 'resonance';
      }
      onCreated(reading);
      setOffWorkTitle('');
      setOffTitle('');
      setOffAuthor('');
      setOffRawText('');
      setSourceEchoKey(undefined);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建离线精读篇目失败。');
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label="扩展自选经典细读"
      >
        <div
          className="card-editorial animate-fade-up flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl"
          style={{ boxShadow: 'var(--shadow-popover)' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-start justify-between border-b border-[var(--border-color)] px-6 py-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--accent-gold)_16%,transparent)] text-[var(--accent-gold)]">
                <BookPlus className="h-4.5 w-4.5" />
              </span>
              <div>
                <h2 className="font-serif-editorial text-xl font-bold text-[var(--text-primary)]">
                  扩展自选经典细读
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  输入书名 / 主题自动获取精读片段，或离线粘贴原著建档
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
              aria-label="关闭弹窗"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Mode Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-color)] bg-[var(--bg-subtle)]/40 px-6 py-3">
            <div className="inline-flex rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-1 text-xs">
              <button
                type="button"
                onClick={() => {
                  setMode('ai');
                  setError(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold transition ${
                  mode === 'ai'
                    ? 'bg-[var(--accent-gold)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" /> AI 自动获取精读片段
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('offline');
                  setError(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold transition ${
                  mode === 'offline'
                    ? 'bg-[var(--accent-ultramarine)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <FileText className="h-3.5 w-3.5" /> 离线粘贴原著自建
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <Settings2 className="h-3 w-3" />
              {live ? `已连 ${config.model}` : '配置 AI 密钥'}
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-5 text-sm">
            {mode === 'ai' ? (
              <form id="ai-reading-form" onSubmit={handleAiGenerate} className="space-y-4">
                {!live && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--accent-gold)]/40 bg-[color-mix(in_srgb,var(--accent-gold)_9%,var(--bg-surface))] p-3.5 text-xs">
                    <span className="text-[var(--text-primary)]">
                      需先配置自有 API Key（DeepSeek / OpenAI / Gemini 等）方可按书名自动生成精读拆解；也可切换右侧「离线粘贴原著自建」立即使用。
                    </span>
                    <button
                      type="button"
                      onClick={() => setSettingsOpen(true)}
                      className="shrink-0 rounded-lg bg-[var(--accent-gold)] px-3 py-1.5 font-semibold text-white"
                    >
                      立即配置
                    </button>
                  </div>
                )}

                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)]">
                    书名 / 章节 / 哲学主题 <span className="text-[var(--accent-terracotta)]">*</span>
                  </label>
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="例如：《社会契约论》卷一、斯宾诺莎《伦理学》、或“自由意志与决定论”"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {PRESET_TOPICS.map((preset) => (
                      <button
                        key={preset.query}
                        type="button"
                        onClick={() => {
                          setQuery(preset.query);
                          setAuthorHint(preset.author);
                        }}
                        className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] transition hover:text-[var(--accent-gold)]"
                      >
                        {preset.query}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-[var(--text-secondary)]">
                      作者提示（可选）
                    </label>
                    <input
                      value={authorHint}
                      onChange={(e) => setAuthorHint(e.target.value)}
                      placeholder="例如：卢梭 / 庄子 / 塞涅卡"
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[var(--text-secondary)]">
                      生成段落数量
                    </label>
                    <div className="mt-1.5 flex gap-2 text-xs">
                      {([3, 4] as const).map((cnt) => (
                        <button
                          key={cnt}
                          type="button"
                          onClick={() => setPassageCount(cnt)}
                          className="flex-1 rounded-xl border py-2 font-medium transition"
                          style={{
                            borderColor: passageCount === cnt ? 'var(--accent-gold)' : 'var(--border-color)',
                            backgroundColor:
                              passageCount === cnt
                                ? 'color-mix(in srgb, var(--accent-gold) 14%, var(--bg-surface))'
                                : 'var(--bg-page)',
                            color: passageCount === cnt ? 'var(--accent-gold)' : 'var(--text-secondary)',
                          }}
                        >
                          {cnt} 个精读段
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)]">
                    粘贴手头原文 / 译文片段（可选，填入后 AI 将精准围绕你的文本拆解）
                  </label>
                  <textarea
                    value={pastedText}
                    onChange={(e) => setPastedText(e.target.value)}
                    rows={4}
                    placeholder="留空则由 AI 自动挑选公版经典片段或生成合规核心短引精析…"
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3 text-xs leading-relaxed text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                </div>
              </form>
            ) : (
              <form id="offline-reading-form" onSubmit={handleOfflineCreate} className="space-y-4">
                <div className="subtle-surface rounded-xl p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  无需 API Key，100% 离线可用。粘贴多段原著时用<strong>空行</strong>分隔，系统会自动切分为逐段卡片，支持批注与划句收藏；日后配置密钥还可一键「AI 补全四维精解」。
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-[var(--text-secondary)]">
                      书名 / 篇章 <span className="text-[var(--accent-terracotta)]">*</span>
                    </label>
                    <input
                      required
                      value={offWorkTitle}
                      onChange={(e) => setOffWorkTitle(e.target.value)}
                      placeholder="例如：道德经 · 第一章"
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-ultramarine)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[var(--text-secondary)]">
                      作者 <span className="text-[var(--accent-terracotta)]">*</span>
                    </label>
                    <input
                      required
                      value={offAuthor}
                      onChange={(e) => setOffAuthor(e.target.value)}
                      placeholder="例如：老子 / 马可·奥勒留"
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-ultramarine)] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-[var(--text-secondary)]">
                      专题副标题（可选）
                    </label>
                    <input
                      value={offTitle}
                      onChange={(e) => setOffTitle(e.target.value)}
                      placeholder="例如：道可道非常道"
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-ultramarine)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[var(--text-secondary)]">
                      原著语种
                    </label>
                    <input
                      value={offLang}
                      onChange={(e) => setOffLang(e.target.value)}
                      placeholder="中文 / 古希腊语 / 德语 / 英语"
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-ultramarine)] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[var(--text-secondary)]">
                    原著正文（空行分段，最多切 12 段） <span className="text-[var(--accent-terracotta)]">*</span>
                  </label>
                  <textarea
                    required
                    value={offRawText}
                    onChange={(e) => setOffRawText(e.target.value)}
                    rows={6}
                    placeholder={'道可道，非常道。名可名，非常名。\n\n无名天地之始；有名万物之母。'}
                    className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3 text-xs leading-relaxed text-[var(--text-primary)] focus:border-[var(--accent-ultramarine)] focus:outline-none"
                  />
                </div>
              </form>
            )}

            {error && (
              <div className="mt-4 rounded-xl border border-[var(--accent-terracotta)]/40 bg-[color-mix(in_srgb,var(--accent-terracotta)_10%,var(--bg-surface))] p-3 text-xs text-[var(--accent-terracotta)]">
                {error}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2 border-t border-[var(--border-color)] bg-[var(--bg-subtle)]/40 px-6 py-3.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)]"
            >
              取消
            </button>
            {mode === 'ai' ? (
              <button
                type="submit"
                form="ai-reading-form"
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-gold)] px-5 py-2 text-xs font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
              >
                {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                {loading ? '正在生成精读拆解…' : live ? '生成并进入细读' : '配置密钥并生成'}
              </button>
            ) : (
              <button
                type="submit"
                form="offline-reading-form"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-ultramarine)] px-5 py-2 text-xs font-semibold text-white transition hover:opacity-90"
              >
                切分并进入细读
              </button>
            )}
          </div>
        </div>
      </div>

      <AiSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onConfigChange={(cfg) => setConfig(cfg)}
      />
    </>
  );
};
