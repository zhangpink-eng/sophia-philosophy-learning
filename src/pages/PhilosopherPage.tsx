import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  BookOpenText,
  CheckCircle2,
  ChevronDown,
  Compass,
  FlaskConical,
  GitCompareArrows,
  Lightbulb,
  MessageSquareText,
  NotebookPen,
  Quote,
  ScrollText,
  Square,
  Volume2,
} from 'lucide-react';
import { PHILOSOPHER_MAP } from '../data/philosophers';
import { ERA_MAP } from '../data/eras';
import { THEME_MAP } from '../data/themes';
import { EXPERIMENT_MAP } from '../data/experiments';
import { GLOSSARY_MAP } from '../data/glossary';
import { getQuizzesForPhilosopher } from '../data/quizzes';
import { PHILOSOPHER_ECHOES } from '../data/culturalEchoes';
import { CLASSIC_READINGS } from '../data/classicReadings';
import { CulturalEchoCard } from '../components/resonance/CulturalEchoCard';
import { useStudy } from '../context/StudyContext';
import { RichPhilosophyText } from '../components/reading/RichPhilosophyText';
import { SocraticQuiz } from '../components/reading/SocraticQuiz';
import { FlagshipDiagramRenderer } from '../components/diagrams/FlagshipDiagramRenderer';
import { SocraticChatDrawer } from '../components/agora/SocraticChatDrawer';
import { EASTERN_ECHO_BY_PHILOSOPHER } from '../data/v5StudioData';
import {
  getAudioSnapshot,
  naturalAudio,
  subscribeAudioState,
} from '../services/naturalAudio';

const FLOW_PORTRAITS: Record<string, { mp4: string; poster: string; label: string }> = {
  socrates: {
    mp4: './video/sophia-portrait-socrates.mp4',
    poster: './video/sophia-portrait-socrates.jpg',
    label: '雅典活画肖像',
  },
  kant: {
    mp4: './video/sophia-portrait-kant.mp4',
    poster: './video/sophia-portrait-kant.jpg',
    label: '哥尼斯堡活画肖像',
  },
};

export const PhilosopherPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    completedPhilosophers,
    bookmarkedPhilosophers,
    bookmarkedQuotes,
    notes,
    customReadings,
    togglePhilosopherComplete,
    togglePhilosopherBookmark,
    toggleQuoteBookmark,
    saveNote,
  } = useStudy();

  const [openObjectionIdx, setOpenObjectionIdx] = useState<number | null>(0);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [portraitLive, setPortraitLive] = useState(true);
  const [echoOpen, setEchoOpen] = useState(false);

  const canSpeak = true;

  useEffect(() => {
    return subscribeAudioState(() => {
      const snap = getAudioSnapshot();
      setSpeakingId(snap.narratingId);
    });
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setOpenObjectionIdx(0);
    setEchoOpen(false);
    naturalAudio.stopNarration();
    setSpeakingId(null);
    return () => {
      naturalAudio.stopNarration();
    };
  }, [id]);

  const handleToggleSpeak = (quoteId: string, original: string, lang: string) => {
    const cleaned = original.split('(')[0].trim() || original;
    void naturalAudio.speakText(quoteId, cleaned, lang);
  };

  const philosopher = id ? PHILOSOPHER_MAP[id] : undefined;
  if (!philosopher) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-serif-editorial text-2xl font-bold">未找到该哲学家档案</h1>
        <Link to="/" className="mt-4 inline-block text-sm text-[var(--accent-gold)] hover:underline">
          返回总览首页
        </Link>
      </div>
    );
  }

  const era = ERA_MAP[philosopher.eraId];
  const isDone = completedPhilosophers.includes(philosopher.id);
  const isBookmarked = bookmarkedPhilosophers.includes(philosopher.id);
  const echoes = PHILOSOPHER_ECHOES[philosopher.id] ?? [];
  const linkedReadings = [...customReadings, ...CLASSIC_READINGS].filter(
    (r) => r.philosopherId === philosopher.id,
  );
  const comparePartnerId =
    philosopher.influences.influenced[0]?.id ??
    philosopher.influences.inspiredBy[0]?.id ??
    (philosopher.id === 'plato' ? 'aristotle' : 'plato');

  return (
    <article className="mx-auto max-w-4xl space-y-10 px-4 py-8 sm:px-6 sm:py-12">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/era/${era.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> {era.roman}. {era.title}
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-gold)]/55 bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] px-3 py-1.5 text-xs font-semibold text-[var(--accent-gold)] transition hover:border-[var(--accent-gold)]"
          >
            <MessageSquareText className="h-3.5 w-3.5" /> 向他发问
          </button>

          <Link
            to={`/compare?ids=${philosopher.id},${comparePartnerId}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-ultramarine)] hover:text-[var(--accent-ultramarine)]"
          >
            <GitCompareArrows className="h-3.5 w-3.5" /> 横向对比
          </Link>

          <button
            type="button"
            onClick={() => togglePhilosopherBookmark(philosopher.id)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)]"
          >
            <Bookmark
              className="h-3.5 w-3.5"
              fill={isBookmarked ? 'var(--accent-gold)' : 'none'}
              color={isBookmarked ? 'var(--accent-gold)' : 'currentColor'}
            />
            {isBookmarked ? '已收藏' : '收藏'}
          </button>

          <button
            type="button"
            onClick={() => togglePhilosopherComplete(philosopher.id)}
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
            {isDone ? '已标记研读' : '标记已研读'}
          </button>
        </div>
      </div>

      {/* Header profile */}
      <header className="card-editorial rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span
            className="rounded-full px-3 py-0.5 font-semibold"
            style={{
              backgroundColor: `color-mix(in srgb, ${era.accentVar} 14%, transparent)`,
              color: era.accentVar,
            }}
          >
            {philosopher.school}
          </span>
          <span className="text-[var(--text-muted)]">
            {philosopher.years} · {philosopher.origin}
          </span>
        </div>

        <h1 className="font-serif-editorial mt-4 text-3xl font-bold text-[var(--text-primary)] sm:text-5xl">
          {philosopher.name}
        </h1>
        <p className="mt-1.5 font-serif-editorial text-lg italic text-[var(--text-muted)]">
          {philosopher.foreignName}
        </p>

        <blockquote className="mt-6 border-l-3 border-[var(--accent-gold)] pl-4 font-serif-editorial text-lg font-medium leading-relaxed text-[var(--text-primary)]">
          “{philosopher.oneLineQuestion}”
        </blockquote>
        <p className="mt-3 text-sm text-[var(--text-secondary)]">{philosopher.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {philosopher.themes.map((tid) => {
            const th = THEME_MAP[tid];
            return (
              <Link
                key={tid}
                to={`/themes/${tid}`}
                className="rounded-full border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              >
                专题 · {th.title}
              </Link>
            );
          })}
          {philosopher.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-xs text-[var(--text-muted)]">
              #{tag}
            </span>
          ))}
        </div>

        {/* Depth quick jumps */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-color)] pt-5 text-xs">
          <span className="text-[var(--text-muted)] self-center mr-1">渐进三层导航：</span>
          {[
            { href: '#layer1', label: 'I. 直觉导读' },
            { href: '#diagram', label: '交互哲学模型' },
            { href: '#layer2', label: 'II. 体系精讲' },
            { href: '#layer3', label: 'III. 原典溯源' },
            { href: '#lineage', label: '思想承接' },
          ].map((nav) => (
            <a
              key={nav.href}
              href={nav.href}
              className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1 font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              {nav.label}
            </a>
          ))}
        </div>
      </header>

      {/* Layer 1: Intuition */}
      <section id="layer1" className="scroll-mt-24 space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--accent-terracotta)_14%,transparent)] text-[var(--accent-terracotta)]">
            <Lightbulb className="h-4 w-4" />
          </span>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-terracotta)]">
              Layer I · Intuition
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
              直觉导读（通俗破冰）
            </h2>
          </div>
        </div>

        <div className="card-editorial space-y-6 rounded-2xl p-6 sm:p-8">
          <div>
            <h3 className="font-serif-editorial text-base font-bold text-[var(--accent-terracotta)]">
              他最焦虑的问题是什么？
            </h3>
            <p className="prose-philosophy mt-2">
              <RichPhilosophyText text={philosopher.layer1.anxiety} />
            </p>
          </div>

          <div className="subtle-surface rounded-2xl p-5">
            <div className="text-xs font-semibold text-[var(--accent-gold)]">生活化核心类比</div>
            <h3 className="font-serif-editorial mt-1 text-lg font-bold text-[var(--text-primary)]">
              {philosopher.layer1.analogyTitle}
            </h3>
            <p className="prose-philosophy mt-2 text-sm sm:text-base">
              <RichPhilosophyText text={philosopher.layer1.analogy} />
            </p>
          </div>

          <div>
            <h3 className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
              核心主张速览（点击金色虚线词可查原文与词源）
            </h3>
            <ul className="mt-3 space-y-2.5">
              {philosopher.layer1.coreClaims.map((claim, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/70 p-3.5 text-sm leading-relaxed text-[var(--text-primary)]"
                >
                  <span className="font-serif-editorial mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-gold)]/15 text-xs font-bold text-[var(--accent-gold)]">
                    {idx + 1}
                  </span>
                  <RichPhilosophyText text={claim} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Diagram */}
      <div id="diagram" className="scroll-mt-24">
        <FlagshipDiagramRenderer philosopher={philosopher} />
      </div>

      {/* Layer 2: Systematic Exposition */}
      <section id="layer2" className="scroll-mt-24 space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--accent-ultramarine)_14%,transparent)] text-[var(--accent-ultramarine)]">
            <BookOpen className="h-4 w-4" />
          </span>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-ultramarine)]">
              Layer II · System & Critique
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
              体系精讲与思辨交锋
            </h2>
          </div>
        </div>

        <div className="card-editorial space-y-8 rounded-2xl p-6 sm:p-8">
          {philosopher.layer2.sections.map((sec) => (
            <div key={sec.title}>
              <h3 className="font-serif-editorial text-xl font-bold text-[var(--text-primary)]">
                {sec.title}
              </h3>
              <div className="prose-philosophy mt-3 space-y-3">
                {sec.content.map((para, i) => (
                  <p key={i}>
                    <RichPhilosophyText text={para} />
                  </p>
                ))}
              </div>
            </div>
          ))}

          {/* Objections accordion */}
          {philosopher.layer2.objections.length > 0 && (
            <div className="border-t border-[var(--border-color)] pt-6">
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
                经典质疑与回应 · Critical Dialogue
              </div>
              <div className="space-y-3">
                {philosopher.layer2.objections.map((obj, idx) => {
                  const isOpen = openObjectionIdx === idx;
                  return (
                    <div
                      key={obj.objectionTitle}
                      className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/60"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenObjectionIdx(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-[var(--text-primary)]"
                      >
                        <span>质疑：{obj.objectionTitle}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="space-y-3 border-t border-[var(--border-color)] px-4 py-4 text-sm leading-relaxed">
                          <p className="text-[var(--text-primary)]">
                            <strong className="text-[var(--accent-terracotta)]">反方发问：</strong>
                            <RichPhilosophyText text={obj.objection} />
                          </p>
                          <p className="text-[var(--text-primary)]">
                            <strong className="text-[var(--accent-sage)]">回应与演进：</strong>
                            <RichPhilosophyText text={obj.reply} />
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Key terms chips */}
          {philosopher.keyTermIds.length > 0 && (
            <div className="border-t border-[var(--border-color)] pt-5">
              <div className="text-xs font-semibold text-[var(--text-muted)]">本篇关键术语索引</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {philosopher.keyTermIds.map((tid) => {
                  const t = GLOSSARY_MAP[tid];
                  if (!t) return null;
                  return (
                    <Link
                      key={tid}
                      to={`/glossary?q=${encodeURIComponent(t.term)}`}
                      className="rounded-xl border border-[var(--accent-gold)]/35 bg-[color-mix(in_srgb,var(--accent-gold)_8%,var(--bg-surface))] px-3 py-1.5 text-xs transition hover:border-[var(--accent-gold)]"
                    >
                      <span className="font-semibold text-[var(--accent-gold)]">{t.term}</span>
                      <span className="ml-1.5 italic text-[var(--text-muted)]">{t.original}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Layer 3: Primary Sources */}
      <section id="layer3" className="scroll-mt-24 space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--accent-gold)_16%,transparent)] text-[var(--accent-gold)]">
            <ScrollText className="h-4 w-4" />
          </span>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-gold)]">
              Layer III · Primary Texts
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
              原典溯源与延伸阅读
            </h2>
          </div>
        </div>

        <div className="space-y-4">
          {philosopher.layer3.quotes.map((q) => {
            const saved = bookmarkedQuotes.some((bq) => bq.id === q.id);
            return (
              <div key={q.id} className="card-editorial rounded-2xl p-6">
                <div className="flex items-start justify-between gap-3">
                  <Quote className="h-5 w-5 shrink-0 text-[var(--accent-gold)]" />
                  <div className="flex items-center gap-2">
                    {canSpeak && (
                      <button
                        type="button"
                        onClick={() => handleToggleSpeak(q.id, q.original, q.originalLang)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] transition hover:border-[var(--accent-ultramarine)] hover:text-[var(--accent-ultramarine)]"
                        title={`使用浏览器语音朗读 ${q.originalLang} 原句`}
                      >
                        {speakingId === q.id ? (
                          <>
                            <Square className="h-3 w-3 text-[var(--accent-terracotta)]" /> 停止朗读
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3 w-3" /> 朗读原句
                          </>
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        toggleQuoteBookmark({
                          id: q.id,
                          philosopherId: philosopher.id,
                          philosopherName: philosopher.name,
                          chinese: q.chinese,
                          source: q.source,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]"
                    >
                      <Bookmark
                        className="h-3 w-3"
                        fill={saved ? 'var(--accent-gold)' : 'none'}
                        color={saved ? 'var(--accent-gold)' : 'currentColor'}
                      />
                      {saved ? '已收藏金句' : '收藏金句'}
                    </button>
                  </div>
                </div>
                <p className="font-serif-editorial mt-3 text-xl font-medium leading-relaxed text-[var(--text-primary)]">
                  “{q.chinese}”
                </p>
                <p className="mt-2 text-sm italic text-[var(--text-muted)]">{q.original}</p>
                <div className="mt-2 text-xs font-medium text-[var(--accent-gold)]">
                  —— {q.source} · {q.originalLang}
                </div>
                <div className="subtle-surface mt-4 rounded-xl p-3.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-primary)]">白话解读：</strong>
                  <RichPhilosophyText text={q.commentary} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="card-editorial rounded-2xl p-6">
          <h3 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
            代表著作导览
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {philosopher.layer3.works.map((w) => (
              <div key={w.title} className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/70 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="font-serif-editorial font-bold text-[var(--text-primary)]">{w.title}</div>
                  <span className="shrink-0 text-[11px] text-[var(--text-muted)]">{w.year}</span>
                </div>
                <div className="mt-0.5 text-xs italic text-[var(--accent-gold)]">{w.originalTitle}</div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">{w.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">进阶阅读建议：</strong>
            {philosopher.layer3.furtherReading}
          </p>

          {linkedReadings.length > 0 && (
            <div className="mt-5 border-t border-[var(--border-color)] pt-5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
                <BookOpenText className="h-4 w-4" /> 经典细读室 · 逐段精读本作者原典
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {linkedReadings.map((r) => (
                  <Link
                    key={r.id}
                    to={`/reader/${r.id}`}
                    className="subtle-surface group flex items-center justify-between gap-3 rounded-xl p-3.5 transition hover:border-[var(--accent-gold)]"
                  >
                    <div className="min-w-0">
                      <div className="font-serif-editorial text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                        {r.title}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-[var(--text-muted)]">
                        {r.workTitle} · {r.passages.length} 段精解 · {r.originalLang}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent-gold)] transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Experiments */}
      {philosopher.relatedExperiments && philosopher.relatedExperiments.length > 0 && (
        <section className="card-editorial rounded-2xl p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
            <FlaskConical className="h-4 w-4" /> 关联交互式思想实验
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {philosopher.relatedExperiments.map((eid) => {
              const exp = EXPERIMENT_MAP[eid];
              if (!exp) return null;
              return (
                <Link
                  key={eid}
                  to={`/experiments/${eid}`}
                  className="subtle-surface group rounded-xl p-4 transition hover:border-[var(--accent-terracotta)]"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-[var(--accent-terracotta)]">{exp.category}</span>
                    <span className="text-[var(--text-muted)]">约 {exp.estimatedMinutes} 分钟</span>
                  </div>
                  <div className="font-serif-editorial mt-1.5 text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-terracotta)]">
                    {exp.title}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">{exp.hook}</p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Cross-domain Cultural Echoes */}
      {echoes.length > 0 && (
        <section className="card-editorial rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-plum)]">
              <Compass className="h-4 w-4" /> 跨界回响 · 点击展开双向精讲
            </div>
            <div className="flex items-center gap-3 text-[11px] font-medium">
              <Link to="/resonance" className="text-[var(--accent-plum)] hover:underline">
                文明共振馆 →
              </Link>
              <Link to="/games" className="text-[var(--accent-gold)] hover:underline">
                时空侦探 →
              </Link>
            </div>
          </div>
          <div className="mt-4 grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {echoes.map((echo) => (
              <CulturalEchoCard
                key={`${echo.domain}-${echo.title}`}
                echo={echo}
                hidePhilosopherId={philosopher.id}
              />
            ))}
          </div>
        </section>
      )}

      {/* Socratic Scenario Quiz */}
      <SocraticQuiz
        key={`quiz-${philosopher.id}`}
        questions={getQuizzesForPhilosopher(philosopher.id, philosopher.eraId)}
        currentPhilosopherId={philosopher.id}
      />

      {/* Personal Reading Note */}
      <section className="card-editorial space-y-3 rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <NotebookPen className="h-4 w-4 text-[var(--accent-gold)]" />
            我的思考随笔（本地自动保存）
          </div>
          <Link to="/review" className="text-xs font-medium text-[var(--accent-gold)] hover:underline">
            前往个人书房导出 Markdown →
          </Link>
        </div>
        <textarea
          value={notes[philosopher.id]?.text ?? ''}
          onChange={(e) => saveNote(philosopher.id, e.target.value)}
          rows={4}
          placeholder={`写下你对「${philosopher.name}」的赞同、反驳或联想到的人生体验…`}
          className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3.5 text-sm leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
        />
        {notes[philosopher.id] && (
          <div className="text-[11px] text-[var(--accent-sage)]">
            ✓ 已自动保存（更新于 {new Date(notes[philosopher.id].updatedAt).toLocaleTimeString('zh-CN')}）
          </div>
        )}
      </section>

      {/* Intellectual Lineage */}
      <section id="lineage" className="scroll-mt-24 grid gap-5 md:grid-cols-2">
        <div className="card-editorial rounded-2xl p-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-ultramarine)]">
            承继与回应 · Inspired By
          </div>
          {philosopher.influences.inspiredBy.length === 0 ? (
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              作为西方理性探索的源头先驱，直接开启了自然哲学传统。
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {philosopher.influences.inspiredBy.map((item) => {
                const target = PHILOSOPHER_MAP[item.id];
                if (!target) return null;
                return (
                  <Link
                    key={item.id}
                    to={`/philosopher/${item.id}`}
                    className="block rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/70 p-3.5 transition hover:border-[var(--accent-ultramarine)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif-editorial font-bold text-[var(--text-primary)]">
                        ← {target.name}
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">{target.years}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.note}
                    </p>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="card-editorial rounded-2xl p-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-sage)]">
            历史回响 · Influenced
          </div>
          {philosopher.influences.influenced.length === 0 ? (
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              当代仍在持续塑造政治哲学、法理制度与公共政策讨论。
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {philosopher.influences.influenced.map((item) => {
                const target = PHILOSOPHER_MAP[item.id];
                if (!target) return null;
                return (
                  <Link
                    key={item.id}
                    to={`/philosopher/${item.id}`}
                    className="block rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/70 p-3.5 transition hover:border-[var(--accent-sage)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif-editorial font-bold text-[var(--text-primary)]">
                        {target.name} →
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">{target.years}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.note}
                    </p>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Mark complete CTA */}
      {(() => {
        const easternEcho = EASTERN_ECHO_BY_PHILOSOPHER[philosopher.id];
        if (!easternEcho) return null;
        return (
          <section className="card-editorial overflow-hidden rounded-2xl border border-[var(--border-color)]">
            <button
              type="button"
              onClick={() => setEchoOpen((v) => !v)}
              className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left text-xs transition hover:bg-[var(--bg-subtle)]/60"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[color-mix(in_srgb,var(--accent-sage)_15%,transparent)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-sage)]">
                  彼岸回声 · 道枢互照
                </span>
                <span className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
                  {philosopher.name} × {easternEcho.easternFigure}
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">
                  {easternEcho.traditionLabel}
                </span>
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform ${
                  echoOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {echoOpen && (
              <div className="space-y-2.5 border-t border-[var(--border-color)] bg-[var(--bg-page)]/60 px-5 py-4 text-xs leading-relaxed">
                <p className="font-medium text-[var(--text-primary)]">
                  共同叩问：{easternEcho.sharedQuestion}
                </p>
                <p className="text-[var(--text-secondary)]">
                  <strong className="text-[var(--accent-sage)]">共鸣：</strong>
                  {easternEcho.convergence}
                </p>
                <p className="text-[var(--text-secondary)]">
                  <strong className="text-[var(--accent-gold)]">分殊边界：</strong>
                  {easternEcho.divergence}
                </p>
                <a
                  href={easternEcho.daoshuUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 pt-1 font-semibold text-[var(--accent-sage)] hover:underline"
                >
                  {easternEcho.daoshuLabel} <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </section>
        );
      })()}

      {(() => {
        const portrait = FLOW_PORTRAITS[philosopher.id];
        if (!portrait) return null;
        return (
          <section className="card-editorial flex flex-wrap items-center gap-4 rounded-2xl p-4 sm:p-5">
            <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl border border-[var(--accent-gold)]/45 bg-black/10 shadow-sm">
              {portraitLive ? (
                <video
                  src={portrait.mp4}
                  poster={portrait.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                  aria-label={`${philosopher.name}活画肖像`}
                />
              ) : (
                <img
                  src={portrait.poster}
                  alt={`${philosopher.name}古典肖像`}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <div className="min-w-[200px] flex-1 space-y-1.5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_15%,transparent)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-gold)]">
                  Google Flow · {portrait.label}
                </span>
                <button
                  type="button"
                  onClick={() => setPortraitLive((v) => !v)}
                  className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)]"
                >
                  {portraitLive ? '切换静帧' : '开启活画微动'}
                </button>
              </div>
              <p className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
                与「{philosopher.name}」隔空对坐沉思
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">
                微动态静音循环肖像，按需加载；点击右侧按钮也可开启苏格拉底式对话。
              </p>
            </div>
          </section>
        );
      })()}

      <div className="flex justify-center pt-4">
        <button
          type="button"
          onClick={() => togglePhilosopherComplete(philosopher.id)}
          className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold transition"
          style={{
            backgroundColor: isDone ? 'var(--accent-sage)' : 'var(--accent-terracotta)',
            color: '#fff',
          }}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isDone ? `已完成研读「${philosopher.name}」` : `完成研读，点亮「${philosopher.name}」`}
          {!isDone && <ArrowRight className="h-4 w-4" />}
        </button>
      </div>

      <SocraticChatDrawer
        philosopher={philosopher}
        open={chatOpen}
        onClose={() => setChatOpen(false)}
      />
    </article>
  );
};
