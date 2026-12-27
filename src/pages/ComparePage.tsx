import React, { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, GitCompareArrows, Plus, Shuffle, X } from 'lucide-react';
import { ERAS, ERA_MAP } from '../data/eras';
import { PHILOSOPHERS, PHILOSOPHER_MAP } from '../data/philosophers';
import { THEME_MAP } from '../data/themes';
import { GLOSSARY_MAP } from '../data/glossary';
import {
  COMPARE_PRESETS,
  RELATION_META,
  classifyInfluenceRelation,
} from '../data/comparisons';
import { RichPhilosophyText } from '../components/reading/RichPhilosophyText';

export const ComparePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedIds = useMemo(() => {
    const raw = searchParams.get('ids');
    const parsed = raw
      ? raw
          .split(',')
          .map((s) => s.trim())
          .filter((id) => Boolean(PHILOSOPHER_MAP[id]))
      : [];
    const unique = Array.from(new Set(parsed)).slice(0, 3);
    if (unique.length >= 2) return unique;
    if (unique.length === 1) {
      const p = PHILOSOPHER_MAP[unique[0]];
      const partner =
        p.influences.influenced[0]?.id ??
        p.influences.inspiredBy[0]?.id ??
        (unique[0] === 'plato' ? 'aristotle' : 'plato');
      return [unique[0], partner];
    }
    return ['aristotle', 'kant', 'mill'];
  }, [searchParams]);

  const setIds = (ids: string[]) => {
    setSearchParams({ ids: ids.join(',') }, { replace: true });
  };

  const selected = selectedIds.map((id) => PHILOSOPHER_MAP[id]).filter(Boolean);

  const activePreset = COMPARE_PRESETS.find(
    (p) =>
      p.philosopherIds.length === selectedIds.length &&
      p.philosopherIds.every((id) => selectedIds.includes(id)),
  );

  // Detect direct intellectual exchanges between selected philosophers
  const directExchanges = useMemo(() => {
    const list: {
      fromId: string;
      toId: string;
      note: string;
      relation: ReturnType<typeof classifyInfluenceRelation>;
    }[] = [];
    const idSet = new Set(selectedIds);
    selected.forEach((p) => {
      p.influences.influenced.forEach((inf) => {
        if (idSet.has(inf.id)) {
          list.push({
            fromId: p.id,
            toId: inf.id,
            note: inf.note,
            relation: classifyInfluenceRelation(inf.note),
          });
        }
      });
    });
    return list;
  }, [selected, selectedIds]);

  // Shared glossary terms
  const sharedTerms = useMemo(() => {
    if (selected.length < 2) return [];
    const counts = new Map<string, number>();
    selected.forEach((p) => {
      p.keyTermIds.forEach((tid) => {
        counts.set(tid, (counts.get(tid) ?? 0) + 1);
      });
    });
    return Array.from(counts.entries())
      .filter(([, count]) => count >= 2)
      .map(([tid]) => GLOSSARY_MAP[tid])
      .filter(Boolean);
  }, [selected]);

  const handleSelectChange = (idx: number, newId: string) => {
    const next = [...selectedIds];
    next[idx] = newId;
    setIds(Array.from(new Set(next)));
  };

  const handleAddThird = () => {
    if (selectedIds.length >= 3) return;
    const candidate = PHILOSOPHERS.find((p) => !selectedIds.includes(p.id));
    if (candidate) setIds([...selectedIds, candidate.id]);
  };

  const handleRemove = (idx: number) => {
    if (selectedIds.length <= 2) return;
    setIds(selectedIds.filter((_, i) => i !== idx));
  };

  const handleRandom = () => {
    const otherPresets = COMPARE_PRESETS.filter((p) => p.id !== activePreset?.id);
    const pick = otherPresets[Math.floor(Math.random() * otherPresets.length)];
    if (pick) setIds(pick.philosopherIds);
  };

  const gridColsClass =
    selected.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-terracotta)]">
            <GitCompareArrows className="h-4 w-4" /> Comparative Matrix · 跨时空交锋
          </div>
          <h1 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            哲学家横向对比器
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            把不同时代、相互争锋的思想家并排置于同一张对照台上，一眼看清他们在核心问题、论证路径与原典立场上的分歧与呼应。
          </p>
        </div>

        <button
          type="button"
          onClick={handleRandom}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
        >
          <Shuffle className="h-3.5 w-3.5" /> 随机换一组对决
        </button>
      </div>

      {/* Presets */}
      <section className="card-editorial space-y-3 rounded-2xl p-5">
        <div className="text-xs font-semibold text-[var(--text-muted)]">经典预设对决（一键切换）</div>
        <div className="flex flex-wrap gap-2">
          {COMPARE_PRESETS.map((preset) => {
            const isAct = activePreset?.id === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setIds(preset.philosopherIds)}
                className="rounded-xl border px-3 py-1.5 text-xs font-medium transition"
                style={{
                  backgroundColor: isAct
                    ? 'color-mix(in srgb, var(--accent-terracotta) 14%, var(--bg-surface))'
                    : 'var(--bg-page)',
                  borderColor: isAct ? 'var(--accent-terracotta)' : 'var(--border-color)',
                  color: isAct ? 'var(--accent-terracotta)' : 'var(--text-secondary)',
                }}
              >
                {preset.title}
                <span className="ml-1.5 hidden text-[10px] opacity-75 sm:inline">
                  {preset.subtitle}
                </span>
              </button>
            );
          })}
        </div>
        {activePreset && (
          <p className="subtle-surface rounded-xl px-3.5 py-2 text-xs text-[var(--text-primary)]">
            <strong className="text-[var(--accent-gold)]">焦点追问：</strong>
            {activePreset.focus}
          </p>
        )}
      </section>

      {/* Free selector bar */}
      <section className="grid gap-3 md:grid-cols-3">
        {selectedIds.map((pid, idx) => (
          <div
            key={`${pid}-${idx}`}
            className="card-editorial flex items-center gap-2 rounded-2xl p-3"
          >
            <span className="font-serif-editorial flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-subtle)] text-xs font-bold text-[var(--accent-gold)]">
              {idx + 1}
            </span>
            <select
              value={pid}
              onChange={(e) => handleSelectChange(idx, e.target.value)}
              className="w-full min-w-0 bg-transparent text-sm font-semibold text-[var(--text-primary)] focus:outline-none"
              aria-label={`选择第 ${idx + 1} 位哲学家`}
            >
              {ERAS.map((era) => (
                <optgroup key={era.id} label={`${era.roman}. ${era.title}`}>
                  {era.philosopherIds.map((eid) => {
                    const p = PHILOSOPHER_MAP[eid];
                    if (!p) return null;
                    return (
                      <option
                        key={eid}
                        value={eid}
                        disabled={selectedIds.includes(eid) && eid !== pid}
                      >
                        {p.name}（{p.years}）
                      </option>
                    );
                  })}
                </optgroup>
              ))}
            </select>
            {selectedIds.length > 2 && (
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-terracotta)]"
                aria-label="移除该对比项"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        ))}

        {selectedIds.length < 3 && (
          <button
            type="button"
            onClick={handleAddThird}
            className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-page)]/60 p-3 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
          >
            <Plus className="h-4 w-4" /> 加入第 3 位哲学家对比
          </button>
        )}
      </section>

      {/* Direct historical exchanges */}
      {(directExchanges.length > 0 || sharedTerms.length > 0) && (
        <section className="card-editorial space-y-4 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
              直接历史交锋与共同概念
            </h2>
            <Link
              to="/lineage"
              className="text-xs font-medium text-[var(--accent-ultramarine)] hover:underline"
            >
              在全史思想谱系图中查看 →
            </Link>
          </div>

          {directExchanges.length > 0 && (
            <div className="grid gap-3 md:grid-cols-2">
              {directExchanges.map((ex, i) => {
                const from = PHILOSOPHER_MAP[ex.fromId];
                const to = PHILOSOPHER_MAP[ex.toId];
                const meta = RELATION_META[ex.relation];
                return (
                  <div
                    key={`${ex.fromId}-${ex.toId}-${i}`}
                    className="rounded-xl border p-3.5 text-sm"
                    style={{
                      backgroundColor: meta.bg,
                      borderColor: `color-mix(in srgb, ${meta.color} 32%, transparent)`,
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[var(--text-primary)]">
                        {from.name} → {to.name}
                      </span>
                      <span className="font-semibold" style={{ color: meta.color }}>
                        {meta.label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {ex.note}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {sharedTerms.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[var(--text-muted)]">共同关键词：</span>
              {sharedTerms.map((t) => (
                <Link
                  key={t.id}
                  to={`/glossary?q=${encodeURIComponent(t.term)}`}
                  className="rounded-full border border-[var(--accent-gold)]/40 bg-[color-mix(in_srgb,var(--accent-gold)_10%,var(--bg-surface))] px-2.5 py-0.5 font-medium text-[var(--accent-gold)] hover:border-[var(--accent-gold)]"
                >
                  {t.term} · {t.original}
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Comparison Matrix Rows */}
      <div className="space-y-6">
        {/* Row 1: Profile */}
        <MatrixRow label="时代 · 学派 · 问题域" colsClass={gridColsClass}>
          {selected.map((p) => {
            const era = ERA_MAP[p.eraId];
            return (
              <div key={p.id} className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${era.accentVar} 14%, transparent)`,
                      color: era.accentVar,
                    }}
                  >
                    {era.roman}. {era.title}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">{p.years}</span>
                </div>
                <h3 className="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
                  {p.name}
                </h3>
                <p className="text-xs italic text-[var(--text-muted)]">
                  {p.foreignName} · {p.school}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {p.themes.map((tid) => (
                    <span
                      key={tid}
                      className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]"
                    >
                      {THEME_MAP[tid].title}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </MatrixRow>

        {/* Row 2: Core Question */}
        <MatrixRow label="核心追问与直觉痛点" colsClass={gridColsClass}>
          {selected.map((p) => (
            <div key={p.id} className="space-y-3">
              <blockquote className="border-l-2 border-[var(--accent-gold)] pl-3 font-serif-editorial text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                “{p.oneLineQuestion}”
              </blockquote>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {p.layer1.analogyTitle}
              </p>
            </div>
          ))}
        </MatrixRow>

        {/* Row 3: Core Claims */}
        <MatrixRow label="核心主张对照（支持点击术语释义）" colsClass={gridColsClass}>
          {selected.map((p) => (
            <ul key={p.id} className="space-y-2 text-xs leading-relaxed text-[var(--text-primary)]">
              {p.layer1.coreClaims.map((claim, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-0.5 font-serif-editorial font-bold text-[var(--accent-gold)]">
                    {idx + 1}.
                  </span>
                  <RichPhilosophyText text={claim} />
                </li>
              ))}
            </ul>
          ))}
        </MatrixRow>

        {/* Row 4: Argument Conclusion vs Objection */}
        <MatrixRow label="论证结论 vs. 经典反驳" colsClass={gridColsClass}>
          {selected.map((p) => {
            const concl = p.argumentGraph.nodes.find((n) => n.kind === 'conclusion');
            const obj = p.argumentGraph.nodes.find((n) => n.kind === 'objection');
            return (
              <div key={p.id} className="space-y-3 text-xs leading-relaxed">
                {concl && (
                  <div className="rounded-xl border border-[var(--accent-sage)]/30 bg-[color-mix(in_srgb,var(--accent-sage)_8%,var(--bg-surface))] p-3">
                    <div className="font-semibold text-[var(--accent-sage)]">
                      结论：{concl.label}
                    </div>
                    <p className="mt-1 text-[var(--text-primary)]">{concl.summary}</p>
                  </div>
                )}
                {obj && (
                  <div className="rounded-xl border border-[var(--accent-terracotta)]/30 bg-[color-mix(in_srgb,var(--accent-terracotta)_8%,var(--bg-surface))] p-3">
                    <div className="font-semibold text-[var(--accent-terracotta)]">
                      反驳：{obj.label.replace(/^反驳[：:]\s*/, '')}
                    </div>
                    <p className="mt-1 text-[var(--text-primary)]">{obj.summary}</p>
                  </div>
                )}
              </div>
            );
          })}
        </MatrixRow>

        {/* Row 5: Primary Quote & Link */}
        <MatrixRow label="代表原典金句与精读入口" colsClass={gridColsClass}>
          {selected.map((p) => {
            const q = p.layer3.quotes[0];
            return (
              <div key={p.id} className="flex h-full flex-col justify-between gap-4">
                {q && (
                  <div>
                    <p className="font-serif-editorial text-sm leading-relaxed text-[var(--text-primary)]">
                      “{q.chinese}”
                    </p>
                    <div className="mt-1.5 text-[11px] text-[var(--accent-gold)]">
                      —— {q.source}
                    </div>
                  </div>
                )}
                <Link
                  to={`/philosopher/${p.id}`}
                  className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                >
                  精读 {p.name} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </MatrixRow>
      </div>
    </div>
  );
};

const MatrixRow: React.FC<{
  label: string;
  colsClass: string;
  children: React.ReactNode;
}> = ({ label, colsClass, children }) => (
  <section className="card-editorial overflow-hidden rounded-2xl">
    <div className="border-b border-[var(--border-color)] bg-[var(--bg-subtle)]/55 px-5 py-2.5 text-xs font-semibold tracking-wider text-[var(--text-secondary)]">
      {label}
    </div>
    <div className={`grid divide-y divide-[var(--border-color)] md:divide-x md:divide-y-0 ${colsClass}`}>
      {React.Children.map(children, (child, i) => (
        <div key={i} className="p-5">
          {child}
        </div>
      ))}
    </div>
  </section>
);
