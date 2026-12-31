import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenText,
  BookPlus,
  CheckCircle2,
  Library,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { CLASSIC_READINGS, CLASSIC_READING_MAP, PHILOSOPHY_READINGS, RESONANCE_READINGS } from '../data/classicReadings';
import { ERAS } from '../data/eras';
import { useStudy } from '../context/StudyContext';
import { CloseReadingStudio } from '../components/reader/CloseReadingStudio';
import { CustomReadingModal } from '../components/reader/CustomReadingModal';
import { EbookImportModal } from '../components/reading/EbookImportModal';
import { listEbooks } from '../services/ebookParser';

export const ReaderPage: React.FC = () => {
  const { readingId } = useParams<{ readingId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    completedReadings,
    readingAnnotations,
    customReadings,
    addCustomReading,
    updateCustomReading,
    deleteCustomReading,
  } = useStudy();

  const [modalOpen, setModalOpen] = useState(false);
  const [prefill, setPrefill] = useState<{
    title?: string;
    author?: string;
    angle?: string;
    echoKey?: string;
  } | null>(null);
  const [ebookModalOpen, setEbookModalOpen] = useState(false);
  const [ebookCount, setEbookCount] = useState(0);
  const [sourceFilter, setSourceFilter] = useState<'all' | 'builtin' | 'resonance' | 'custom'>('all');
  const [diffFilter, setDiffFilter] = useState<'all' | '入门' | '进阶' | '硬核'>('all');
  const [eraFilter, setEraFilter] = useState<string>('all');

  useEffect(() => {
    const expandTitle = searchParams.get('expandTitle');
    if (expandTitle) {
      setPrefill({
        title: expandTitle,
        author: searchParams.get('expandAuthor') ?? '',
        angle: searchParams.get('expandAngle') ?? '',
        echoKey: searchParams.get('echoKey') ?? '',
      });
      setModalOpen(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    let active = true;
    listEbooks()
      .then((books) => {
        if (active) setEbookCount(books.length);
      })
      .catch(() => {
        // ignore IndexedDB unavailability
      });
    return () => {
      active = false;
    };
  }, []);

  const allReadings = useMemo(
    () => [...customReadings, ...CLASSIC_READINGS],
    [customReadings],
  );

  // Studio view when readingId is present
  if (readingId) {
    const activeReading =
      CLASSIC_READING_MAP[readingId] ?? customReadings.find((r) => r.id === readingId);
    if (!activeReading) {
      return (
        <div className="mx-auto max-w-4xl px-4 py-20 text-center">
          <h1 className="font-serif-editorial text-2xl font-bold">未找到该经典细读篇目</h1>
          <Link
            to="/reader"
            className="mt-4 inline-block text-sm text-[var(--accent-gold)] hover:underline"
          >
            返回经典细读室书架
          </Link>
        </div>
      );
    }
    return (
      <CloseReadingStudio
        reading={activeReading}
        onUpdated={(updated) => updateCustomReading(updated)}
      />
    );
  }

  const filtered = allReadings.filter((r) => {
    if (sourceFilter === 'builtin' && (r.isCustom || r.category === 'resonance')) return false;
    if (sourceFilter === 'resonance' && r.category !== 'resonance') return false;
    if (sourceFilter === 'custom' && !r.isCustom) return false;
    if (diffFilter !== 'all' && r.difficulty !== diffFilter) return false;
    if (eraFilter !== 'all' && r.eraId !== eraFilter) return false;
    return true;
  });

  const annotationCount = Object.keys(readingAnnotations).length;

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      {/* Hero Header */}
      <section className="card-editorial rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-gold)]/40 bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] px-3 py-1 text-[11px] font-semibold text-[var(--accent-gold)]">
              <BookOpenText className="h-3.5 w-3.5" /> V4.5 经典细读室 · Close Reading Studio
            </div>
            <h1 className="font-serif-editorial mt-4 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              逐段拆开原著骨架，真正读懂哲学与跨界经典
            </h1>
            <p className="prose-philosophy mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
              左栏呈献精译与原语双语对照，右栏实时拆解<strong>「逻辑拆骨 · 原语考据 · 隐形对手 · 细读微检」</strong>。内置 <strong>{PHILOSOPHY_READINGS.length} 篇哲学原典 + {RESONANCE_READINGS.length} 篇文明共振跨界原典</strong>，并支持上传整本电子书（术语浮窗 + 跨章对读 + 已细读锚点）！
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setEbookModalOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-2xl border border-[var(--accent-gold)]/55 bg-[color-mix(in_srgb,var(--accent-gold)_11%,var(--bg-surface))] px-4 py-3 text-sm font-semibold text-[var(--accent-gold)] shadow-sm transition hover:bg-[color-mix(in_srgb,var(--accent-gold)_18%,var(--bg-surface))]"
            >
              <Library className="h-4 w-4" />
              <span>导入整本电子书</span>
              {ebookCount > 0 && (
                <span className="rounded-full bg-[var(--accent-gold)] px-1.5 py-0.5 text-[10px] leading-none font-bold text-white">
                  {ebookCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-[var(--accent-gold)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-92"
            >
              <BookPlus className="h-4 w-4" /> 扩展自选经典
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: '哲学原典精选', value: `${PHILOSOPHY_READINGS.length} 篇`, color: 'var(--accent-terracotta)' },
            { label: '跨界共振原典', value: `${RESONANCE_READINGS.length} 篇`, color: 'var(--accent-plum)' },
            { label: '已完成精读', value: `${completedReadings.length} 篇`, color: 'var(--accent-sage)' },
            { label: '批注 / 自选扩展', value: `${annotationCount} / ${customReadings.length}`, color: 'var(--accent-ultramarine)' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3.5">
              <div className="text-[11px] text-[var(--text-muted)]">{stat.label}</div>
              <div className="font-serif-editorial mt-1 text-xl font-bold" style={{ color: stat.color }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="card-editorial flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all' as const, label: `全部（${allReadings.length}）` },
            { id: 'builtin' as const, label: `哲学原典（${PHILOSOPHY_READINGS.length}）` },
            { id: 'resonance' as const, label: `跨界共振（${RESONANCE_READINGS.length}）` },
            { id: 'custom' as const, label: `自选扩展（${customReadings.length}）` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSourceFilter(tab.id)}
              className={`rounded-full px-3 py-1 font-medium transition ${
                sourceFilter === tab.id
                  ? 'bg-[var(--text-primary)] text-[var(--bg-page)]'
                  : 'border border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex gap-1">
            {(['all', '入门', '进阶', '硬核'] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDiffFilter(d)}
                className={`rounded-lg border px-2.5 py-1 font-medium transition ${
                  diffFilter === d
                    ? 'border-[var(--accent-terracotta)] bg-[color-mix(in_srgb,var(--accent-terracotta)_12%,var(--bg-surface))] text-[var(--accent-terracotta)]'
                    : 'border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-secondary)]'
                }`}
              >
                {d === 'all' ? '全部难度' : d}
              </button>
            ))}
          </div>

          <select
            value={eraFilter}
            onChange={(e) => setEraFilter(e.target.value)}
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1 text-xs text-[var(--text-primary)] focus:outline-none"
            aria-label="按时代筛选"
          >
            <option value="all">全部时代</option>
            {ERAS.map((e) => (
              <option key={e.id} value={e.id}>
                {e.roman}. {e.title}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Bookshelf Grid */}
      {filtered.length === 0 ? (
        <div className="card-editorial rounded-2xl p-10 text-center text-sm text-[var(--text-secondary)]">
          当前筛选下暂无篇目。
          {sourceFilter === 'custom' && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-white"
              >
                <BookPlus className="h-3.5 w-3.5" /> 立即扩展你的第一篇自选经典
              </button>
            </div>
          )}
        </div>
      ) : (
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => {
            const done = completedReadings.includes(r.id);
            const isGuided = r.copyrightMode === 'guided-excerpt';
            return (
              <div
                key={r.id}
                className="card-editorial group flex flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[var(--accent-gold)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {r.isCustom ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[color-mix(in_srgb,var(--accent-plum)_14%,transparent)] px-2 py-0.5 font-semibold text-[var(--accent-plum)]">
                          <Sparkles className="h-2.5 w-2.5" /> 自选扩展
                        </span>
                      ) : r.category === 'resonance' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[color-mix(in_srgb,var(--accent-sage)_15%,transparent)] px-2 py-0.5 font-semibold text-[var(--accent-sage)]">
                          <Sparkles className="h-2.5 w-2.5" /> 跨界共振
                        </span>
                      ) : isGuided ? (
                        <span className="rounded-full bg-[color-mix(in_srgb,var(--accent-ultramarine)_14%,transparent)] px-2 py-0.5 font-semibold text-[var(--accent-ultramarine)]">
                          短引精析
                        </span>
                      ) : (
                        <span className="rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_14%,transparent)] px-2 py-0.5 font-semibold text-[var(--accent-gold)]">
                          公版原典
                        </span>
                      )}
                      <span className="rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[var(--text-secondary)]">
                        {r.difficulty} · {r.passages.length} 段
                      </span>
                    </div>

                    {done ? (
                      <span className="inline-flex items-center gap-0.5 font-semibold text-[var(--accent-sage)]">
                        <CheckCircle2 className="h-3 w-3" /> 已读
                      </span>
                    ) : (
                      r.isCustom && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteCustomReading(r.id);
                          }}
                          className="rounded p-1 text-[var(--text-muted)] hover:text-[var(--accent-terracotta)]"
                          title="删除此自选篇目"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )
                    )}
                  </div>

                  <Link to={`/reader/${r.id}`} className="mt-3 block">
                    <h2 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">
                      {r.title}
                    </h2>
                    <div className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                      {r.authorName} · {r.workTitle}
                    </div>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--text-muted)]">
                      {r.intro}
                    </p>
                  </Link>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-color)] pt-3 text-xs">
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {r.originalLang} · 约 {r.estimatedMinutes} 分钟
                  </span>
                  <Link
                    to={`/reader/${r.id}`}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--accent-gold)]"
                  >
                    进入细读 <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </section>
      )}

      <CustomReadingModal
        open={modalOpen}
        prefill={prefill}
        onClose={() => {
          setModalOpen(false);
          setPrefill(null);
        }}
        onCreated={(reading) => {
          addCustomReading(reading);
          navigate(`/reader/${reading.id}`);
        }}
      />

      <EbookImportModal
        open={ebookModalOpen}
        onClose={() => setEbookModalOpen(false)}
        onShelfCountChange={setEbookCount}
        onReadingCreated={(reading) => {
          addCustomReading(reading);
          navigate(`/reader/${reading.id}`);
        }}
      />
    </div>
  );
};
