import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Languages,
  Loader2,
  MessageSquareText,
  NotebookPen,
  Sparkles,
  Square,
  Swords,
  Volume2,
} from 'lucide-react';
import type { ClassicReading, Philosopher } from '../../types/philosophy';
import { PHILOSOPHER_MAP } from '../../data/philosophers';
import { EXPERIMENT_MAP } from '../../data/experiments';
import { useStudy } from '../../context/StudyContext';
import { isAiConfigured, loadAiConfig, type AiConfig } from '../../services/aiClient';
import { enrichCustomReadingWithAi } from '../../services/readingGenerator';
import {
  getAudioSnapshot,
  naturalAudio,
  subscribeAudioState,
} from '../../services/naturalAudio';
import { RichPhilosophyText } from '../reading/RichPhilosophyText';
import { SocraticChatDrawer } from '../agora/SocraticChatDrawer';
import { AiSettingsModal } from '../agora/AiSettingsModal';

interface Props {
  reading: ClassicReading;
  onUpdated?: (reading: ClassicReading) => void;
}

type ViewMode = 'annotated' | 'bilingual' | 'immersive';

function buildFallbackPhilosopher(reading: ClassicReading): Philosopher {
  return {
    id: reading.id,
    name: reading.authorName,
    foreignName: reading.originalWorkTitle,
    years: reading.period,
    origin: '',
    eraId: reading.eraId ?? 'contemporary-frontiers',
    school: reading.workTitle,
    themes: ['epistemology'],
    oneLineQuestion: reading.intro.slice(0, 60),
    tagline: reading.workTitle,
    tags: [],
    layer1: {
      anxiety: reading.intro,
      analogyTitle: reading.title,
      analogy: reading.readingTips,
      coreClaims: reading.passages.slice(0, 3).map((p) => p.keySentence),
    },
    layer2: { sections: [], objections: [] },
    layer3: { quotes: [], works: [], furtherReading: '' },
    argumentGraph: { title: '', subtitle: '', nodes: [], edges: [] },
    influences: { inspiredBy: [], influenced: [] },
    keyTermIds: [],
  };
}

export const CloseReadingStudio: React.FC<Props> = ({ reading, onUpdated }) => {
  const {
    completedReadings,
    toggleReadingComplete,
    readingAnnotations,
    saveReadingAnnotation,
    bookmarkedQuotes,
    toggleQuoteBookmark,
  } = useStudy();

  const [viewMode, setViewMode] = useState<ViewMode>('bilingual');
  const [activeIdx, setActiveIdx] = useState(0);
  const [speakingId, setSpeakingId] = useState<string | null>(() => getAudioSnapshot().narratingId);
  const [pickedOption, setPickedOption] = useState<Record<string, number>>({});
  const [chatOpen, setChatOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [config, setConfig] = useState<AiConfig>(() => loadAiConfig());
  const [enriching, setEnriching] = useState(false);
  const [enrichProgress, setEnrichProgress] = useState<string | null>(null);
  const [enrichError, setEnrichError] = useState<string | null>(null);

  const canSpeak = true;
  const isDone = completedReadings.includes(reading.id);
  const live = isAiConfigured(config);

  useEffect(() => {
    return subscribeAudioState(() => {
      setSpeakingId(getAudioSnapshot().narratingId);
    });
  }, []);

  useEffect(() => {
    setActiveIdx(0);
    setPickedOption({});
    setEnrichProgress(null);
    setEnrichError(null);
    naturalAudio.stopNarration();
    return () => {
      naturalAudio.stopNarration();
    };
  }, [reading.id]);

  const passage = reading.passages[activeIdx] ?? reading.passages[0];
  const annKey = `${reading.id}::${passage.id}`;
  const currentNote = readingAnnotations[annKey]?.text ?? '';
  const philosopherObj = useMemo<Philosopher>(
    () => (reading.philosopherId && PHILOSOPHER_MAP[reading.philosopherId]) || buildFallbackPhilosopher(reading),
    [reading],
  );
  const linkedExp = reading.relatedExperimentId ? EXPERIMENT_MAP[reading.relatedExperimentId] : undefined;

  const handleToggleSpeak = (pid: string, text: string, lang?: string) => {
    void naturalAudio.speakText(pid, text, lang ?? 'zh-CN');
  };

  const handleReadAllPassages = () => {
    const anyCurrentPlaying = reading.passages.some((p) => p.id === speakingId);
    if (anyCurrentPlaying) {
      naturalAudio.stopNarration();
      return;
    }
    naturalAudio.speakQueue(
      reading.passages.map((p) => ({
        id: p.id,
        text: p.chinese.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1'),
        lang: '中文',
      })),
      (activeId) => {
        if (!activeId) return;
        const foundIdx = reading.passages.findIndex((p) => p.id === activeId);
        if (foundIdx >= 0) setActiveIdx(foundIdx);
      },
    );
  };

  const handleEnrich = async () => {
    if (!live) {
      setSettingsOpen(true);
      return;
    }
    setEnriching(true);
    setEnrichProgress(null);
    setEnrichError(null);
    try {
      const updated = await enrichCustomReadingWithAi(
        config,
        reading,
        ({ batchStart, batchEnd, total }) => {
          setEnrichProgress(
            batchStart === batchEnd
              ? `正在补全第 ${batchStart} / ${total} 段…`
              : `正在补全第 ${batchStart}–${batchEnd} / ${total} 段…`,
          );
        },
      );
      onUpdated?.(updated);
    } catch (err) {
      setEnrichError(err instanceof Error ? err.message : '补全精解失败。');
    } finally {
      setEnriching(false);
      setEnrichProgress(null);
    }
  };

  const copyrightBadge =
    reading.copyrightMode === 'public-domain'
      ? { label: '公版原典精译', color: 'var(--accent-sage)' }
      : reading.copyrightMode === 'guided-excerpt'
        ? { label: '短引 + 结构化精析', color: 'var(--accent-ultramarine)' }
        : { label: '自选扩展篇章', color: 'var(--accent-plum)' };

  const selectedOptIdx = pickedOption[passage.id];
  const needsEnrich = reading.isCustom && reading.passages.some((p) => p.keyWords.length === 0);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      {/* Top breadcrumb & toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/reader"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> 返回经典细读室书架
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {needsEnrich && (
            <button
              type="button"
              disabled={enriching}
              onClick={handleEnrich}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-gold)]/55 bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] px-3 py-1.5 text-xs font-semibold text-[var(--accent-gold)] hover:border-[var(--accent-gold)] disabled:opacity-50"
            >
              {enriching ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
              {enriching ? (enrichProgress ?? '正在补全精解…') : 'AI 补全四维精解'}
            </button>
          )}
          <button
            type="button"
            onClick={() => toggleReadingComplete(reading.id)}
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition"
            style={{
              backgroundColor: isDone
                ? 'color-mix(in srgb, var(--accent-sage) 16%, var(--bg-surface))'
                : 'var(--bg-surface)',
              borderColor: isDone ? 'var(--accent-sage)' : 'var(--border-strong)',
              color: isDone ? 'var(--accent-sage)' : 'var(--text-primary)',
            }}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {isDone ? '已完成精读' : '标记完成'}
          </button>
        </div>
      </div>

      {/* Header metadata */}
      <header className="card-editorial rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span
            className="rounded-full px-2.5 py-0.5 font-semibold"
            style={{
              backgroundColor: `color-mix(in srgb, ${copyrightBadge.color} 14%, transparent)`,
              color: copyrightBadge.color,
            }}
          >
            {copyrightBadge.label}
          </span>
          <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[var(--text-secondary)]">
            {reading.originalLang} · {reading.period}
          </span>
          <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[var(--text-secondary)]">
            难度：{reading.difficulty} · 约 {reading.estimatedMinutes} 分钟
          </span>
        </div>

        <h1 className="font-serif-editorial mt-3 text-2xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {reading.title}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-[var(--accent-gold)]">
          {reading.authorName} · {reading.workTitle}
          <span className="ml-2 font-normal italic text-[var(--text-muted)]">
            {reading.originalWorkTitle}
          </span>
        </p>
        <p className="prose-philosophy mt-3 max-w-3xl text-sm sm:text-base">{reading.intro}</p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-color)] pt-4">
          {/* View mode toggle */}
          <div className="inline-flex rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-1 text-xs">
            {[
              { id: 'annotated' as const, label: '精译细读' },
              { id: 'bilingual' as const, label: '双语对照' },
              { id: 'immersive' as const, label: '纯净沉浸' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setViewMode(m.id)}
                className={`rounded-lg px-3 py-1 font-medium transition ${
                  viewMode === m.id
                    ? 'bg-[var(--accent-terracotta)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Cross links */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {reading.philosopherId && PHILOSOPHER_MAP[reading.philosopherId] && (
              <Link
                to={`/philosopher/${reading.philosopherId}`}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1 text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              >
                作者档案 <ArrowRight className="h-3 w-3" />
              </Link>
            )}
            {linkedExp && (
              <Link
                to={`/experiments/${linkedExp.id}`}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-terracotta)]/35 bg-[var(--bg-page)] px-2.5 py-1 text-[var(--accent-terracotta)] hover:border-[var(--accent-terracotta)]"
              >
                <FlaskConical className="h-3 w-3" /> {linkedExp.title}
              </Link>
            )}
            {reading.relatedDecoderId && (
              <Link
                to={`/resonance/${reading.relatedDecoderId}`}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-gold)]/35 bg-[var(--bg-page)] px-2.5 py-1 text-[var(--accent-gold)] hover:border-[var(--accent-gold)]"
              >
                <Sparkles className="h-3 w-3" /> 跨界解码
              </Link>
            )}
            {(reading.category === 'resonance' || reading.sourceEchoKey) && !reading.relatedDecoderId && (
              <Link
                to="/resonance"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-sage)]/40 bg-[var(--bg-page)] px-2.5 py-1 text-[var(--accent-sage)] hover:border-[var(--accent-sage)]"
              >
                <Sparkles className="h-3 w-3" /> 回到文明共振馆
              </Link>
            )}
            <button
              type="button"
              onClick={handleReadAllPassages}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-ultramarine)]/40 bg-[color-mix(in_srgb,var(--accent-ultramarine)_9%,var(--bg-surface))] px-2.5 py-1 font-medium text-[var(--accent-ultramarine)] hover:border-[var(--accent-ultramarine)]"
              title="使用右上角自然人声连续朗读全文（自动压低背景配乐）"
            >
              {reading.passages.some((p) => p.id === speakingId) ? (
                <>
                  <Square className="h-3 w-3" /> 停止朗读
                </>
              ) : (
                <>
                  <Volume2 className="h-3 w-3" /> 自然朗读全文
                </>
              )}
            </button>
          </div>
        </div>

        {enrichError && (
          <div className="mt-4 rounded-xl border border-[var(--accent-terracotta)]/40 bg-[color-mix(in_srgb,var(--accent-terracotta)_10%,var(--bg-surface))] p-3 text-xs text-[var(--accent-terracotta)]">
            {enrichError}
          </div>
        )}
      </header>

      {/* Main Dual-pane Workbench */}
      <div className={`grid gap-6 ${viewMode === 'immersive' ? 'mx-auto max-w-3xl' : 'lg:grid-cols-12'}`}>
        {/* Left: Primary Text Passages */}
        <section className={`space-y-4 ${viewMode === 'immersive' ? '' : 'lg:col-span-7'}`}>
          <div className="subtle-surface rounded-xl px-4 py-2.5 text-xs text-[var(--text-secondary)]">
            <strong className="text-[var(--accent-gold)]">细读抓手：</strong>
            {reading.readingTips}
          </div>

          {reading.passages.map((p, idx) => {
            const isActive = idx === activeIdx;
            const quoteId = `reader:${reading.id}:${p.id}`;
            const saved = bookmarkedQuotes.some((q) => q.id === quoteId);
            const hasNote = Boolean(readingAnnotations[`${reading.id}::${p.id}`]?.text.trim());
            return (
              <article
                key={p.id}
                onClick={() => setActiveIdx(idx)}
                className={`cursor-pointer rounded-2xl border p-5 transition sm:p-6 ${
                  isActive && viewMode !== 'immersive'
                    ? 'border-[var(--accent-gold)] bg-[var(--bg-surface)] shadow-sm'
                    : 'border-[var(--border-color)] bg-[var(--bg-surface)]/85 hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-md px-2 py-0.5 font-serif-editorial text-[11px] font-bold"
                      style={{
                        backgroundColor: isActive
                          ? 'color-mix(in srgb, var(--accent-gold) 18%, transparent)'
                          : 'var(--bg-subtle)',
                        color: isActive ? 'var(--accent-gold)' : 'var(--text-secondary)',
                      }}
                    >
                      {p.marker}
                    </span>
                    <h2 className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                      {p.heading}
                    </h2>
                    {hasNote && (
                      <span
                        className="h-2 w-2 rounded-full bg-[var(--accent-terracotta)]"
                        title="本段已有批注"
                      />
                    )}
                  </div>
                  <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                    {canSpeak && (
                      <button
                        type="button"
                        onClick={() =>
                          handleToggleSpeak(
                            p.id,
                            p.chinese.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1'),
                            '中文',
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] px-2 py-1 text-[10px] text-[var(--text-secondary)] hover:border-[var(--accent-ultramarine)] hover:text-[var(--accent-ultramarine)]"
                        title="朗读本段流畅中文"
                      >
                        {speakingId === p.id ? (
                          <Square className="h-3 w-3 text-[var(--accent-terracotta)]" />
                        ) : (
                          <Volume2 className="h-3 w-3" />
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        toggleQuoteBookmark({
                          id: quoteId,
                          philosopherId: reading.philosopherId ?? reading.id,
                          philosopherName: reading.authorName,
                          chinese: p.keySentence,
                          source: `${reading.workTitle}（${p.marker}）`,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] px-2 py-1 text-[10px] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]"
                      title="收藏本段核心论点句"
                    >
                      <Bookmark
                        className="h-3 w-3"
                        fill={saved ? 'var(--accent-gold)' : 'none'}
                        color={saved ? 'var(--accent-gold)' : 'currentColor'}
                      />
                    </button>
                  </div>
                </div>

                <p className="font-serif-editorial mt-3.5 text-[15px] leading-[1.9] text-[var(--text-primary)] sm:text-base">
                  <RichPhilosophyText text={p.chinese} />
                </p>

                {viewMode === 'bilingual' && p.original && (() => {
                  const origIsCjk = /[\u4e00-\u9fff]/.test(p.original.slice(0, 120));
                  const origLabel = p.originalLang ?? reading.originalLang;
                  return (
                    <p
                      className={`mt-3 whitespace-pre-line rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-muted)] ${
                        origIsCjk ? 'not-italic' : 'italic'
                      }`}
                    >
                      <span className="mr-1.5 not-italic font-semibold text-[var(--accent-gold)]">
                        {origLabel === '原书选段' ? '原书选段：' : `原文对照（${origLabel}）：`}
                      </span>
                      {p.original}
                    </p>
                  );
                })()}

                {viewMode !== 'immersive' && (
                  <div className="mt-3 border-l-2 border-[var(--accent-gold)]/70 pl-3 text-xs text-[var(--text-secondary)]">
                    <span className="font-semibold text-[var(--accent-gold)]">核心句眼：</span>
                    “{p.keySentence}”
                  </div>
                )}
              </article>
            );
          })}
        </section>

        {/* Right: 4-Dimension Close Reading Inspector */}
        {viewMode !== 'immersive' && (
          <aside className="lg:col-span-5">
            <div className="space-y-4 lg:sticky lg:top-20">
              <div className="card-editorial space-y-5 rounded-3xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-color)] pb-3">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-gold)]">
                      当前拆解 · {passage.marker}
                    </div>
                    <h3 className="font-serif-editorial mt-0.5 text-lg font-bold text-[var(--text-primary)]">
                      {passage.heading}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    <button
                      type="button"
                      disabled={activeIdx === 0}
                      onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                      className="rounded-lg border border-[var(--border-color)] px-2 py-1 text-[var(--text-secondary)] disabled:opacity-40"
                    >
                      上段
                    </button>
                    <button
                      type="button"
                      disabled={activeIdx === reading.passages.length - 1}
                      onClick={() => setActiveIdx((i) => Math.min(reading.passages.length - 1, i + 1))}
                      className="rounded-lg border border-[var(--border-color)] px-2 py-1 text-[var(--text-secondary)] disabled:opacity-40"
                    >
                      下段
                    </button>
                  </div>
                </div>

                {/* 1. Logic Breakdown */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[var(--accent-ultramarine)]">
                    ① 逻辑拆骨（前提 → 推论 → 结论）
                  </div>
                  <div className="space-y-1.5 text-xs">
                    <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 px-3 py-2">
                      <span className="font-bold text-[var(--text-muted)]">前提：</span>
                      <RichPhilosophyText text={passage.logicBreakdown.premise} />
                    </div>
                    <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 px-3 py-2">
                      <span className="font-bold text-[var(--accent-ultramarine)]">推论：</span>
                      <RichPhilosophyText text={passage.logicBreakdown.inference} />
                    </div>
                    <div className="rounded-xl border border-[var(--accent-sage)]/35 bg-[color-mix(in_srgb,var(--accent-sage)_8%,var(--bg-surface))] px-3 py-2">
                      <span className="font-bold text-[var(--accent-sage)]">结论：</span>
                      <RichPhilosophyText text={passage.logicBreakdown.conclusion} />
                    </div>
                  </div>
                </div>

                {/* 2. Original Language Nuance */}
                {passage.keyWords.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
                      <Languages className="h-3.5 w-3.5" /> ② 原语考据
                    </div>
                    <div className="space-y-2">
                      {passage.keyWords.map((kw) => (
                        <div key={`${kw.word}-${kw.original}`} className="subtle-surface rounded-xl p-3 text-xs">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="font-bold text-[var(--text-primary)]">{kw.word}</span>
                            {kw.original && (
                              <span className="italic text-[var(--accent-gold)]">{kw.original}</span>
                            )}
                          </div>
                          <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                            <RichPhilosophyText text={kw.nuance} />
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. Hidden Opponent */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-terracotta)]">
                    <Swords className="h-3.5 w-3.5" /> ③ 隐形对手 / 弦外之音
                  </div>
                  <p className="rounded-xl border border-[var(--accent-terracotta)]/25 bg-[color-mix(in_srgb,var(--accent-terracotta)_6%,var(--bg-surface))] p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                    <RichPhilosophyText text={passage.hiddenTarget} />
                  </p>
                </div>

                {/* Optional Philosophy Anchor for Cross-Domain Resonance Readings */}
                {reading.philosophyAnchor && (
                  <div className="space-y-2 rounded-2xl border border-[var(--accent-sage)]/35 bg-[color-mix(in_srgb,var(--accent-sage)_8%,var(--bg-surface))] p-3.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-sage)]">
                        <Sparkles className="h-3.5 w-3.5" /> 哲学对照锚点 · {reading.philosophyAnchor.thinkerName}
                      </span>
                      <span className="text-[10px] text-[var(--text-muted)]">
                        {reading.philosophyAnchor.work}
                      </span>
                    </div>
                    <blockquote className="border-l-2 border-[var(--accent-sage)]/60 pl-2.5 font-serif-editorial italic leading-relaxed text-[var(--text-primary)]">
                      “{reading.philosophyAnchor.quote}”
                    </blockquote>
                    <p className="leading-relaxed text-[var(--text-secondary)]">
                      <RichPhilosophyText text={reading.philosophyAnchor.bridgeNote} />
                    </p>
                    {PHILOSOPHER_MAP[reading.philosophyAnchor.thinkerId] && (
                      <Link
                        to={`/philosopher/${reading.philosophyAnchor.thinkerId}`}
                        className="inline-flex items-center gap-1 font-semibold text-[var(--accent-sage)] hover:underline"
                      >
                        精读{reading.philosophyAnchor.thinkerName}档案 <ArrowRight className="h-3 w-3" />
                      </Link>
                    )}
                  </div>
                )}

                {/* 4. Micro Check */}
                {passage.microCheck && (
                  <div className="space-y-2 border-t border-[var(--border-color)] pt-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-plum)]">
                      <HelpCircle className="h-3.5 w-3.5" /> ④ 细读微检
                    </div>
                    <p className="text-xs font-medium text-[var(--text-primary)]">
                      {passage.microCheck.question}
                    </p>
                    <div className="space-y-1.5">
                      {passage.microCheck.options.map((opt, idx) => {
                        const isPicked = selectedOptIdx === idx;
                        const answered = selectedOptIdx !== undefined;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() =>
                              setPickedOption((prev) => ({ ...prev, [passage.id]: idx }))
                            }
                            className="w-full rounded-xl border p-2.5 text-left text-xs leading-relaxed transition"
                            style={{
                              borderColor: isPicked
                                ? opt.isCorrect
                                  ? 'var(--accent-sage)'
                                  : 'var(--accent-terracotta)'
                                : 'var(--border-color)',
                              backgroundColor: isPicked
                                ? opt.isCorrect
                                  ? 'color-mix(in srgb, var(--accent-sage) 12%, var(--bg-surface))'
                                  : 'color-mix(in srgb, var(--accent-terracotta) 10%, var(--bg-surface))'
                                : 'var(--bg-page)',
                            }}
                          >
                            <div className="text-[var(--text-primary)]">{opt.label}</div>
                            {answered && isPicked && (
                              <div
                                className="mt-1.5 text-[11px]"
                                style={{
                                  color: opt.isCorrect ? 'var(--accent-sage)' : 'var(--accent-terracotta)',
                                }}
                              >
                                {opt.isCorrect ? '✓ 读透了：' : '✗ 再细看：'}
                                {opt.explanation}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Annotation & Ask Author */}
                <div className="space-y-2.5 border-t border-[var(--border-color)] pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                      <NotebookPen className="h-3.5 w-3.5 text-[var(--accent-gold)]" /> 本段个人批注
                    </span>
                    <span className="text-[10px] text-[var(--text-muted)]">自动保存 · 汇总至书房</span>
                  </div>
                  <textarea
                    value={currentNote}
                    onChange={(e) => saveReadingAnnotation(annKey, e.target.value)}
                    rows={3}
                    placeholder="记下你的赞同、疑惑或反驳…"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3 text-xs leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => setChatOpen(true)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-ultramarine)] px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-92"
                  >
                    <MessageSquareText className="h-4 w-4" /> 就本段向「{reading.authorName}」发问
                  </button>
                  <Link
                    to="/review?tab=feynman"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--accent-plum)]/40 bg-[color-mix(in_srgb,var(--accent-plum)_8%,var(--bg-surface))] px-4 py-2 text-xs font-semibold text-[var(--accent-plum)] transition hover:border-[var(--accent-plum)]"
                  >
                    费曼自述检验（压力测试） <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>

      <SocraticChatDrawer
        philosopher={philosopherObj}
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        passageContext={{
          workTitle: reading.workTitle,
          marker: passage.marker,
          heading: passage.heading,
          chinese: passage.chinese,
          original: passage.original,
        }}
      />

      <AiSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onConfigChange={(cfg) => setConfig(cfg)}
      />
    </div>
  );
};
