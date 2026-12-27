import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, BookOpenText, FlaskConical, Layers, Search, Sparkles, User, X } from 'lucide-react';
import { PHILOSOPHERS, PHILOSOPHER_MAP } from '../../data/philosophers';
import { GLOSSARY_TERMS } from '../../data/glossary';
import { THOUGHT_EXPERIMENTS } from '../../data/experiments';
import { THEMES } from '../../data/themes';
import { CULTURAL_DOMAIN_META, PHILOSOPHER_ECHOES } from '../../data/culturalEchoes';
import { CULTURAL_DECODERS } from '../../data/culturalResonanceDeep';
import { CLASSIC_READINGS } from '../../data/classicReadings';
import { useStudy } from '../../context/StudyContext';

export const GlobalSearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen, customReadings } = useStudy();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const allReadings = [...customReadings, ...CLASSIC_READINGS];
    if (!q) {
      return {
        philosophers: PHILOSOPHERS.filter((p) => p.flagshipDiagramId).slice(0, 6),
        terms: GLOSSARY_TERMS.slice(0, 6),
        experiments: THOUGHT_EXPERIMENTS.slice(0, 4),
        themes: THEMES.slice(0, 3),
        echoes: [] as { philosopherId: string; title: string; connection: string; domainLabel: string }[],
        decoders: CULTURAL_DECODERS.slice(0, 3),
        readings: allReadings.slice(0, 4),
      };
    }

    const echoes: { philosopherId: string; title: string; connection: string; domainLabel: string }[] = [];
    for (const [pid, list] of Object.entries(PHILOSOPHER_ECHOES)) {
      for (const e of list) {
        if (
          e.title.toLowerCase().includes(q) ||
          e.creatorOrYear.toLowerCase().includes(q) ||
          e.connection.toLowerCase().includes(q) ||
          (e.scene && e.scene.toLowerCase().includes(q))
        ) {
          echoes.push({
            philosopherId: pid,
            title: e.title,
            connection: e.connection,
            domainLabel: CULTURAL_DOMAIN_META[e.domain].short,
          });
        }
      }
    }

    const decoders = CULTURAL_DECODERS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.subtitle.toLowerCase().includes(q) ||
        d.overview.toLowerCase().includes(q) ||
        d.layers.some(
          (l) =>
            l.sceneTitle.toLowerCase().includes(q) ||
            l.philosophicalLens.toLowerCase().includes(q),
        ),
    );

    const readings = allReadings.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.workTitle.toLowerCase().includes(q) ||
        r.authorName.toLowerCase().includes(q) ||
        r.originalWorkTitle.toLowerCase().includes(q) ||
        r.passages.some((p) => p.heading.toLowerCase().includes(q)),
    );

    return {
      philosophers: PHILOSOPHERS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.foreignName.toLowerCase().includes(q) ||
          p.school.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      ).slice(0, 8),
      terms: GLOSSARY_TERMS.filter(
        (t) =>
          t.term.toLowerCase().includes(q) ||
          t.original.toLowerCase().includes(q) ||
          t.definition.toLowerCase().includes(q),
      ).slice(0, 6),
      experiments: THOUGHT_EXPERIMENTS.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.englishTitle.toLowerCase().includes(q) ||
          e.hook.toLowerCase().includes(q),
      ).slice(0, 5),
      themes: THEMES.filter(
        (th) =>
          th.title.toLowerCase().includes(q) ||
          th.coreQuestion.toLowerCase().includes(q),
      ),
      echoes: echoes.slice(0, 6),
      decoders: decoders.slice(0, 5),
      readings: readings.slice(0, 5),
    };
  }, [customReadings, query]);

  if (!searchOpen) return null;

  const go = (path: string) => {
    setSearchOpen(false);
    setQuery('');
    navigate(path);
  };

  const totalCount =
    results.philosophers.length +
    results.terms.length +
    results.experiments.length +
    results.themes.length +
    results.echoes.length +
    results.decoders.length +
    results.readings.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-16 backdrop-blur-[2px]"
      onClick={() => setSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="全局检索"
    >
      <div
        className="card-editorial animate-fade-up w-full max-w-2xl overflow-hidden rounded-2xl"
        style={{ boxShadow: 'var(--shadow-popover)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-color)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--accent-gold)]" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索哲学家（康德）、术语（Dasein）、或跨界作品（1984、黑客帝国、神曲）…"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-3 space-y-4">
          {!query && (
            <div className="px-2 text-[11px] font-medium text-[var(--text-muted)]">
              快捷精选（含旗舰交互图解哲学家与热门实验）
            </div>
          )}

          {totalCount === 0 && (
            <div className="py-10 text-center text-sm text-[var(--text-muted)]">
              未找到匹配条目，试试搜索「柏拉图」「休谟」「无知之幕」或「Logos」。
            </div>
          )}

          {results.philosophers.length > 0 && (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 px-2 text-[11px] font-semibold text-[var(--text-muted)]">
                <User className="h-3.5 w-3.5" /> 哲学家
              </div>
              <div className="grid gap-1">
                {results.philosophers.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => go(`/philosopher/${p.id}`)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition hover:bg-[var(--bg-subtle)]"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {p.name}{' '}
                        <span className="font-normal text-xs text-[var(--text-muted)]">
                          {p.foreignName}
                        </span>
                      </div>
                      <div className="line-clamp-1 text-xs text-[var(--text-secondary)]">
                        {p.tagline}
                      </div>
                    </div>
                    {p.flagshipDiagramId && (
                      <span className="shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_16%,transparent)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-gold)]">
                        交互模型
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.readings.length > 0 && (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 px-2 text-[11px] font-semibold text-[var(--text-muted)]">
                <BookOpenText className="h-3.5 w-3.5" /> 经典细读室（逐段原典精解）
              </div>
              <div className="grid gap-1">
                {results.readings.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => go(`/reader/${r.id}`)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {r.title}
                      </div>
                      <div className="line-clamp-1 text-xs text-[var(--text-secondary)]">
                        {r.authorName} · {r.workTitle}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent-terracotta)_14%,transparent)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-terracotta)]">
                      {r.passages.length} 段精读
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.decoders.length > 0 && (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 px-2 text-[11px] font-semibold text-[var(--text-muted)]">
                <Layers className="h-3.5 w-3.5" /> 跨界哲学解码专题（文明共振馆）
              </div>
              <div className="grid gap-1">
                {results.decoders.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => go(`/resonance/${d.id}`)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {d.title}
                      </div>
                      <div className="line-clamp-1 text-xs text-[var(--text-secondary)]">
                        {d.subtitle}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_15%,transparent)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-gold)]">
                      {d.layers.length} 层解码
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.echoes.length > 0 && (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 px-2 text-[11px] font-semibold text-[var(--text-muted)]">
                <Sparkles className="h-3.5 w-3.5" /> 跨界回响（文学 · 艺术 · 历史 · 科学 · 宗教）
              </div>
              <div className="grid gap-1">
                {results.echoes.map((e, idx) => {
                  const p = PHILOSOPHER_MAP[e.philosopherId];
                  return (
                    <button
                      key={`${e.philosopherId}-${idx}`}
                      type="button"
                      onClick={() => go(`/philosopher/${e.philosopherId}`)}
                      className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-[var(--bg-subtle)]"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          {e.title}
                        </div>
                        <div className="line-clamp-1 text-xs text-[var(--text-secondary)]">
                          {e.connection}
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] text-[var(--accent-gold)]">
                        {e.domainLabel} → {p?.name.split('（')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {results.experiments.length > 0 && (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 px-2 text-[11px] font-semibold text-[var(--text-muted)]">
                <FlaskConical className="h-3.5 w-3.5" /> 思想实验
              </div>
              <div className="grid gap-1">
                {results.experiments.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => go(`/experiments/${e.id}`)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition hover:bg-[var(--bg-subtle)]"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {e.title}
                      </div>
                      <div className="line-clamp-1 text-xs text-[var(--text-secondary)]">
                        {e.hook}
                      </div>
                    </div>
                    <span className="shrink-0 text-[11px] text-[var(--text-muted)]">{e.difficulty}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.terms.length > 0 && (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 px-2 text-[11px] font-semibold text-[var(--text-muted)]">
                <BookOpen className="h-3.5 w-3.5" /> 哲学术语
              </div>
              <div className="grid gap-1">
                {results.terms.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => go(`/glossary?q=${encodeURIComponent(t.term)}`)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition hover:bg-[var(--bg-subtle)]"
                  >
                    <div className="min-w-0">
                      <span className="text-sm font-semibold text-[var(--text-primary)]">{t.term}</span>
                      <span className="ml-2 text-xs italic text-[var(--accent-gold)]">{t.original}</span>
                      <div className="line-clamp-1 text-xs text-[var(--text-secondary)]">{t.definition}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
