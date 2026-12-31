import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookMarked,
  Cloud,
  Compass,
  Download,
  Layers,
  MessageSquareWarning,
  NotebookPen,
  RefreshCw,
  RotateCw,
  Sparkles,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { GLOSSARY_MAP, GLOSSARY_TERMS } from '../data/glossary';
import { PHILOSOPHER_MAP } from '../data/philosophers';
import { CLASSIC_READING_MAP } from '../data/classicReadings';
import { PhilosophyRadar } from '../components/review/PhilosophyRadar';
import { AnnotationStarGraph } from '../components/review/AnnotationStarGraph';
import { ExLibrisExporter } from '../components/review/ExLibrisExporter';
import { FeynmanStressTest } from '../components/review/FeynmanStressTest';
import { ContemporaryLensLab } from '../components/review/ContemporaryLensLab';

interface FlashcardItem {
  id: string;
  badge: string;
  front: string;
  subtitle: string;
  backMain: string;
  backExtra: string;
  link?: string;
}

const FEATURED_TERM_IDS = [
  'arche',
  'logos',
  'eidos',
  'eudaimonia',
  'ataraxia',
  'distentio-animi',
  'occams-razor',
  'cogito',
  'tabula-rasa',
  'constant-conjunction',
  'synthetic-a-priori',
  'categorical-imperative',
  'aufhebung',
  'alienation',
  'ubermensch',
  'language-game',
  'dasein',
  'banality-of-evil',
  'paradigm-shift',
  'hard-problem',
];

export const ReviewPage: React.FC = () => {
  const {
    bookmarkedTerms,
    bookmarkedQuotes,
    notes,
    readingAnnotations,
    customReadings,
    solvedQuizzes,
    flashcardProgress,
    reviewFlashcard,
    saveNote,
    saveReadingAnnotation,
    exportNotesMarkdown,
    setSyncOpen,
    syncState,
    syncCloudNow,
  } = useStudy();

  const [searchParams, setSearchParams] = useSearchParams();
  type StudyTab = 'radar' | 'feynman' | 'lens' | 'flashcards' | 'notes';
  const paramTab = searchParams.get('tab') as StudyTab | null;
  const initialTab: StudyTab =
    paramTab && ['radar', 'feynman', 'lens', 'flashcards', 'notes'].includes(paramTab)
      ? paramTab
      : 'radar';

  const [tab, setTab] = useState<StudyTab>(initialTab);
  const [useFeatured, setUseFeatured] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mdNotice, setMdNotice] = useState<string | null>(null);

  useEffect(() => {
    const next = searchParams.get('tab') as StudyTab | null;
    if (next && ['radar', 'feynman', 'lens', 'flashcards', 'notes'].includes(next)) {
      setTab(next);
    }
  }, [searchParams]);

  const switchTab = (next: StudyTab) => {
    setTab(next);
    setSearchParams(next === 'radar' ? {} : { tab: next }, { replace: true });
  };

  const cards = useMemo<FlashcardItem[]>(() => {
    const saved: FlashcardItem[] = [];

    bookmarkedTerms.forEach((tid) => {
      const t = GLOSSARY_MAP[tid];
      if (!t) return;
      saved.push({
        id: `term:${t.id}`,
        badge: `术语 · ${t.language}`,
        front: t.term,
        subtitle: t.original,
        backMain: t.definition,
        backExtra: `词源：${t.etymology}`,
        link: `/glossary?q=${encodeURIComponent(t.term)}`,
      });
    });

    bookmarkedQuotes.forEach((q) => {
      saved.push({
        id: `quote:${q.id}`,
        badge: `原典金句 · ${q.philosopherName}`,
        front: `“${q.chinese}”`,
        subtitle: '这句原典出自哪部著作？蕴含何种核心洞见？',
        backMain: `${q.philosopherName} · ${q.source}`,
        backExtra: '点击下方链接回到原典溯源与白话解读。',
        link: `/philosopher/${q.philosopherId}`,
      });
    });

    if (saved.length > 0 && !useFeatured) return saved;

    return FEATURED_TERM_IDS.map((tid) => GLOSSARY_MAP[tid] ?? GLOSSARY_TERMS[0])
      .filter(Boolean)
      .map((t) => ({
        id: `term:${t.id}`,
        badge: `精选核心术语 · ${t.language}`,
        front: t.term,
        subtitle: t.original,
        backMain: t.definition,
        backExtra: `词源：${t.etymology}`,
        link: `/glossary?q=${encodeURIComponent(t.term)}`,
      }));
  }, [bookmarkedQuotes, bookmarkedTerms, useFeatured]);

  const now = Date.now();
  const dueCount = cards.filter((c) => {
    const p = flashcardProgress[c.id];
    return !p || p.nextReviewAt <= now;
  }).length;
  const totalReviews = Object.values(flashcardProgress).reduce((sum, p) => sum + p.reviews, 0);

  const safeIdx = cards.length > 0 ? cardIdx % cards.length : 0;
  const currentCard = cards[safeIdx];
  const currentProgress = currentCard ? flashcardProgress[currentCard.id] : undefined;

  const handleRate = (rating: 'again' | 'good' | 'easy') => {
    if (!currentCard) return;
    reviewFlashcard(currentCard.id, rating);
    setFlipped(false);
    setCardIdx((i) => (i + 1) % cards.length);
  };

  const handleDownloadMarkdown = () => {
    const md = exportNotesMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sophia-notes-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
    setMdNotice('已导出完整 Markdown 笔记（可直接放入 Obsidian / Notion）！');
  };

  const noteEntries = Object.entries(notes).sort((a, b) => b[1].updatedAt - a[1].updatedAt);
  const annotationEntries = Object.entries(readingAnnotations).sort(
    (a, b) => b[1].updatedAt - a[1].updatedAt,
  );

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)]">
            <BookMarked className="h-4 w-4" /> Personal Study Room · V5.0 思辨书房版
          </div>
          <h1 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            个人哲学书房
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            从“读懂”走向“会论证与沉淀”：查看个人哲学坐标与批注星图、导出藏书票 PNG、体验费曼压力测试与当代议题透镜，并配合间隔复习闪卡巩固核心概念。
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadMarkdown}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-terracotta)] px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-90"
        >
          <Download className="h-3.5 w-3.5" /> 一键导出 Markdown 笔记
        </button>
      </div>

      {mdNotice && (
        <div className="rounded-xl border border-[var(--accent-sage)]/40 bg-[color-mix(in_srgb,var(--accent-sage)_10%,var(--bg-surface))] px-4 py-2.5 text-xs font-medium text-[var(--accent-sage)]">
          {mdNotice}
        </div>
      )}

      {/* Cloud Sync Banner */}
      <div className="card-editorial flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-3.5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--accent-ultramarine)_12%,transparent)] text-[var(--accent-ultramarine)]">
            <Cloud className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[var(--text-primary)]">
              {syncState.status === 'disconnected'
                ? '跨设备端到端加密云同步（未连接）'
                : syncState.status === 'syncing'
                  ? '正在与云端加密同步…'
                  : syncState.status === 'error'
                    ? '云同步出现异常'
                    : `已连接云端空间：${syncState.spaceName}`}
            </div>
            <p className="truncate text-xs text-[var(--text-muted)]">
              {syncState.status === 'disconnected'
                ? '输入空间名与口令，在手机/平板/电脑无损同步进度、笔记、细读批注与闪卡。'
                : syncState.error
                  ? syncState.error
                  : syncState.lastSyncedAt
                    ? `上次同步：${new Date(syncState.lastSyncedAt).toLocaleString('zh-CN')} · 版本 v${syncState.lastRevision}`
                    : '等待首次同步…'}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {syncState.status !== 'disconnected' && (
            <button
              type="button"
              onClick={() => void syncCloudNow()}
              disabled={syncState.status === 'syncing'}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-sage)] hover:text-[var(--accent-sage)] disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${syncState.status === 'syncing' ? 'animate-spin' : ''}`} />
              立即同步
            </button>
          )}
          <button
            type="button"
            onClick={() => setSyncOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-ultramarine)] px-3.5 py-1.5 text-xs font-semibold text-white hover:opacity-90"
          >
            {syncState.status === 'disconnected' ? '开启云同步' : '同步设置'}
          </button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: '待复习闪卡', value: `${dueCount} / ${cards.length}`, color: 'var(--accent-gold)' },
          { label: '累计复习次数', value: `${totalReviews} 次`, color: 'var(--accent-ultramarine)' },
          { label: '已通关思辨题', value: `${solvedQuizzes.length} 道`, color: 'var(--accent-sage)' },
          { label: '我的随笔与批注', value: `${noteEntries.length + annotationEntries.length} 篇`, color: 'var(--accent-terracotta)' },
        ].map((item) => (
          <div key={item.label} className="card-editorial rounded-2xl p-4">
            <div className="text-[11px] text-[var(--text-muted)]">{item.label}</div>
            <div className="font-serif-editorial mt-1 text-xl font-bold" style={{ color: item.color }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Tab switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-1 text-xs sm:text-sm">
          {[
            { id: 'radar' as const, label: '哲学坐标与藏书票', icon: Compass },
            { id: 'feynman' as const, label: '费曼压力测试', icon: MessageSquareWarning },
            { id: 'lens' as const, label: '当代透镜', icon: Sparkles },
            { id: 'flashcards' as const, label: '间隔闪卡', icon: Layers },
            { id: 'notes' as const, label: `随笔批注（${noteEntries.length + annotationEntries.length}）`, icon: NotebookPen },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-medium transition ${
                  tab === item.id
                    ? 'bg-[var(--accent-gold)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> {item.label}
              </button>
            );
          })}
        </div>

        {tab === 'flashcards' && (bookmarkedTerms.length > 0 || bookmarkedQuotes.length > 0) && (
          <button
            type="button"
            onClick={() => {
              setUseFeatured((v) => !v);
              setCardIdx(0);
              setFlipped(false);
            }}
            className="text-xs font-medium text-[var(--accent-ultramarine)] hover:underline"
          >
            {useFeatured ? '切回我的收藏卡组' : '改练精选 20 张高频概念卡'}
          </button>
        )}
      </div>

      {tab === 'radar' && (
        <div className="space-y-6">
          <PhilosophyRadar />
          <AnnotationStarGraph />
          <ExLibrisExporter />
        </div>
      )}

      {tab === 'feynman' && <FeynmanStressTest />}

      {tab === 'lens' && <ContemporaryLensLab />}

      {tab === 'flashcards' && currentCard && (
        <div className="space-y-5">
          {bookmarkedTerms.length === 0 && bookmarkedQuotes.length === 0 && (
            <div className="subtle-surface rounded-xl px-4 py-2.5 text-xs text-[var(--text-secondary)]">
              你暂未收藏术语或金句，已自动为你加载 <strong>精选 20 张高频哲学核心卡</strong>。收藏后将优先复习你的专属卡片。
            </div>
          )}

          <div
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            className="card-editorial flex min-h-[290px] cursor-pointer flex-col items-center justify-center rounded-3xl p-8 text-center transition hover:border-[var(--accent-gold)]"
          >
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <span className="rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_15%,transparent)] px-3 py-0.5 font-semibold text-[var(--accent-gold)]">
                {currentCard.badge}
              </span>
              <span>
                {safeIdx + 1} / {cards.length}
              </span>
              {currentProgress && (
                <span>· 已复习 {currentProgress.reviews} 次</span>
              )}
            </div>

            {!flipped ? (
              <div className="mt-6 space-y-3">
                <h2 className="font-serif-editorial text-2xl font-bold leading-relaxed text-[var(--text-primary)] sm:text-3xl">
                  {currentCard.front}
                </h2>
                <p className="text-sm italic text-[var(--accent-gold)]">{currentCard.subtitle}</p>
                <div className="pt-4 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <RotateCw className="h-3.5 w-3.5" /> 点击卡片翻转查看解析
                </div>
              </div>
            ) : (
              <div className="mt-6 max-w-2xl space-y-3 text-left">
                <p className="prose-philosophy text-base text-[var(--text-primary)]">
                  {currentCard.backMain}
                </p>
                <p className="subtle-surface rounded-xl px-3.5 py-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {currentCard.backExtra}
                </p>
                {currentCard.link && (
                  <div className="pt-1 text-right">
                    <Link
                      to={currentCard.link}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-gold)] hover:underline"
                    >
                      深入查看原条目 <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Rating buttons */}
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => handleRate('again')}
              className="rounded-xl border border-[var(--accent-terracotta)]/40 bg-[color-mix(in_srgb,var(--accent-terracotta)_10%,var(--bg-surface))] px-4 py-3 text-sm font-semibold text-[var(--accent-terracotta)] transition hover:border-[var(--accent-terracotta)]"
            >
              生疏 · 1 天后复习
            </button>
            <button
              type="button"
              onClick={() => handleRate('good')}
              className="rounded-xl border border-[var(--accent-gold)]/45 bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] px-4 py-3 text-sm font-semibold text-[var(--accent-gold)] transition hover:border-[var(--accent-gold)]"
            >
              熟悉 · 3 天+ 复习
            </button>
            <button
              type="button"
              onClick={() => handleRate('easy')}
              className="rounded-xl border border-[var(--accent-sage)]/45 bg-[color-mix(in_srgb,var(--accent-sage)_12%,var(--bg-surface))] px-4 py-3 text-sm font-semibold text-[var(--accent-sage)] transition hover:border-[var(--accent-sage)]"
            >
              掌握 · 7 天+ 复习
            </button>
          </div>
        </div>
      )}

      {tab === 'notes' && (
        <div className="space-y-4">
          {noteEntries.length === 0 ? (
            <div className="card-editorial rounded-2xl p-10 text-center text-sm text-[var(--text-secondary)]">
              <p>还没有记录任何哲学随笔。</p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                前往任意哲学家精读页底部“我的思考随笔”写下你的灵感、反驳或疑问，内容会自动汇集到这里。
              </p>
              <Link
                to="/philosopher/beauvoir"
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-white"
              >
                去波伏娃页面写第一篇随笔 <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            noteEntries.map(([pid, note]) => {
              const p = PHILOSOPHER_MAP[pid];
              return (
                <div key={pid} className="card-editorial space-y-3 rounded-2xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      to={`/philosopher/${pid}`}
                      className="font-serif-editorial text-lg font-bold text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
                    >
                      {p ? p.name : pid}
                      {p && <span className="ml-2 font-sans text-xs font-normal text-[var(--text-muted)]">{p.years}</span>}
                    </Link>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      更新于 {new Date(note.updatedAt).toLocaleString('zh-CN')}
                    </span>
                  </div>
                  <textarea
                    value={note.text}
                    onChange={(e) => saveNote(pid, e.target.value)}
                    rows={4}
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3 text-sm leading-relaxed text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                    placeholder="记录你的思考或反驳…"
                  />
                </div>
              );
            })
          )}

          {/* Close Reading Annotations */}
          <div className="space-y-3 border-t border-[var(--border-color)] pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif-editorial text-xl font-bold text-[var(--text-primary)]">
                经典原典细读批注（{annotationEntries.length}）
              </h2>
              <Link to="/reader" className="text-xs font-medium text-[var(--accent-gold)] hover:underline">
                前往经典细读室 →
              </Link>
            </div>
            {annotationEntries.length === 0 ? (
              <div className="subtle-surface rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
                暂未留下原典细读批注。进入经典细读室点击任意段落，即可在右栏写下逐段批注。
              </div>
            ) : (
              annotationEntries.map(([key, ann]) => {
                const [rid, pid] = key.split('::');
                const reading = CLASSIC_READING_MAP[rid] ?? customReadings.find((r) => r.id === rid);
                const passage = reading?.passages.find((p) => p.id === pid);
                return (
                  <div key={key} className="card-editorial space-y-2.5 rounded-2xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link
                        to={`/reader/${rid}`}
                        className="font-serif-editorial text-base font-bold text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
                      >
                        {reading ? `${reading.workTitle} · ${reading.title}` : rid}
                        {passage && (
                          <span className="ml-2 font-sans text-xs font-normal text-[var(--accent-gold)]">
                            {passage.marker} · {passage.heading}
                          </span>
                        )}
                      </Link>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {new Date(ann.updatedAt).toLocaleString('zh-CN')}
                      </span>
                    </div>
                    <textarea
                      value={ann.text}
                      onChange={(e) => saveReadingAnnotation(key, e.target.value)}
                      rows={3}
                      className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3 text-xs leading-relaxed text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                    />
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Discreet Sister Site Card */}
      <footer className="subtle-surface mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-4 text-xs">
        <div className="space-y-0.5">
          <div className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
            姐妹馆 · 《道枢 · DaoShu》东方生命科学
          </div>
          <p className="text-[11px] text-[var(--text-muted)]">
            共用零知识加密同步后端，风格与访问地址完全独立；可互证佛、道、儒、瑜伽实修与东亚心性脉络。
          </p>
        </div>
        <a
          href="https://zhangpink-eng.github.io/dao-eastern-life-science/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-sage)] hover:text-[var(--accent-sage)]"
        >
          前往道枢 <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </footer>
    </div>
  );
};
