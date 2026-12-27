import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GitCompareArrows } from 'lucide-react';
import { ERAS, ERA_MAP } from '../../data/eras';
import { PHILOSOPHERS, PHILOSOPHER_MAP } from '../../data/philosophers';
import { THEMES } from '../../data/themes';
import type { ThemeId } from '../../types/philosophy';
import {
  RELATION_META,
  classifyInfluenceRelation,
  type InfluenceRelation,
} from '../../data/comparisons';

interface LineageEdge {
  from: string;
  to: string;
  note: string;
  relation: InfluenceRelation;
}

const SVG_W = 1040;
const ROW_H = 112;
const TOP_PAD = 42;
const NODE_W = 108;
const NODE_H = 44;

const SHORT_ERA_LABELS: Record<string, string> = {
  'ancient-greek': '古希腊哲学',
  'hellenistic-roman': '希腊化与罗马',
  'medieval': '中世纪哲学',
  'early-modern': '近代唯理与经验',
  'enlightenment-idealism': '启蒙与德国古典',
  'nineteenth-century': '19世纪现代转折',
  'twentieth-contemporary': '20世纪双峰',
  'contemporary-frontiers': '战后与当代前沿',
};

export const LineageGraph: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('kant');
  const [themeFilter, setThemeFilter] = useState<ThemeId | 'all'>('all');
  const [enabledRelations, setEnabledRelations] = useState<Record<InfluenceRelation, boolean>>({
    inherit: true,
    critique: true,
    synthesize: true,
  });

  const { positions, edges } = useMemo(() => {
    const pos = new Map<string, { x: number; y: number }>();
    const laneLeft = 176;
    const laneWidth = SVG_W - laneLeft - 28;

    ERAS.forEach((era, eraIdx) => {
      const cy = TOP_PAD + eraIdx * ROW_H + 34;
      const count = era.philosopherIds.length;
      const step = laneWidth / Math.max(count, 1);
      era.philosopherIds.forEach((pid, idx) => {
        pos.set(pid, {
          x: laneLeft + step * idx + step / 2,
          y: cy,
        });
      });
    });

    const edgeMap = new Map<string, LineageEdge>();
    PHILOSOPHERS.forEach((p) => {
      p.influences.influenced.forEach((inf) => {
        if (!pos.has(inf.id)) return;
        const key = `${p.id}->${inf.id}`;
        if (!edgeMap.has(key)) {
          edgeMap.set(key, {
            from: p.id,
            to: inf.id,
            note: inf.note,
            relation: classifyInfluenceRelation(inf.note),
          });
        }
      });
      p.influences.inspiredBy.forEach((src) => {
        if (!pos.has(src.id)) return;
        const key = `${src.id}->${p.id}`;
        if (!edgeMap.has(key)) {
          edgeMap.set(key, {
            from: src.id,
            to: p.id,
            note: src.note,
            relation: classifyInfluenceRelation(src.note),
          });
        }
      });
    });

    return { positions: pos, edges: Array.from(edgeMap.values()) };
  }, []);

  const svgHeight = TOP_PAD + ERAS.length * ROW_H + 20;

  const { directSet, secondarySet } = useMemo(() => {
    const direct = new Set<string>([selectedId]);
    const upstream = new Set<string>();
    const downstream = new Set<string>();
    edges.forEach((e) => {
      if (!enabledRelations[e.relation]) return;
      if (e.from === selectedId) {
        direct.add(e.to);
        downstream.add(e.to);
      }
      if (e.to === selectedId) {
        direct.add(e.from);
        upstream.add(e.from);
      }
    });
    const secondary = new Set<string>();
    edges.forEach((e) => {
      if (!enabledRelations[e.relation]) return;
      if (upstream.has(e.to) && !direct.has(e.from)) secondary.add(e.from);
      if (downstream.has(e.from) && !direct.has(e.to)) secondary.add(e.to);
    });
    return { directSet: direct, secondarySet: secondary };
  }, [edges, enabledRelations, selectedId]);

  const toggleRelation = (rel: InfluenceRelation) => {
    setEnabledRelations((prev) => ({ ...prev, [rel]: !prev[rel] }));
  };

  const selected = PHILOSOPHER_MAP[selectedId];
  const selectedEra = selected ? ERA_MAP[selected.eraId] : null;
  const compareTarget =
    selected?.influences.influenced[0]?.id ??
    selected?.influences.inspiredBy[0]?.id ??
    'plato';

  const nodeMatchesTheme = (id: string) => {
    if (themeFilter === 'all') return true;
    return PHILOSOPHER_MAP[id]?.themes.includes(themeFilter) ?? false;
  };

  const incomingEdges = edges.filter((e) => e.to === selectedId);
  const outgoingEdges = edges.filter((e) => e.from === selectedId);

  return (
    <div className="space-y-6">
      {/* Filters toolbar */}
      <div className="card-editorial space-y-3 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-[var(--text-muted)]">专题高亮：</span>
            <button
              type="button"
              onClick={() => setThemeFilter('all')}
              className="rounded-full border px-3 py-1 text-xs font-medium transition"
              style={{
                backgroundColor:
                  themeFilter === 'all'
                    ? 'color-mix(in srgb, var(--accent-gold) 16%, var(--bg-surface))'
                    : 'var(--bg-page)',
                borderColor: themeFilter === 'all' ? 'var(--accent-gold)' : 'var(--border-color)',
                color: themeFilter === 'all' ? 'var(--accent-gold)' : 'var(--text-secondary)',
              }}
            >
              全部专题
            </button>
            {THEMES.map((t) => {
              const isAct = themeFilter === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeFilter(t.id)}
                  className="rounded-full border px-3 py-1 text-xs font-medium transition"
                  style={{
                    backgroundColor: isAct
                      ? `color-mix(in srgb, ${t.accentVar} 16%, var(--bg-surface))`
                      : 'var(--bg-page)',
                    borderColor: isAct ? t.accentVar : 'var(--border-color)',
                    color: isAct ? t.accentVar : 'var(--text-secondary)',
                  }}
                >
                  {t.title.replace('与', '·')}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[var(--text-muted)]">关系：</span>
            {(['inherit', 'critique', 'synthesize'] as InfluenceRelation[]).map((rel) => {
              const meta = RELATION_META[rel];
              const on = enabledRelations[rel];
              return (
                <button
                  key={rel}
                  type="button"
                  onClick={() => toggleRelation(rel)}
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium transition"
                  style={{
                    backgroundColor: on ? meta.bg : 'transparent',
                    borderColor: on ? meta.color : 'var(--border-color)',
                    color: on ? meta.color : 'var(--text-muted)',
                    opacity: on ? 1 : 0.6,
                  }}
                >
                  <svg width="16" height="6" aria-hidden="true">
                    <line
                      x1="0"
                      y1="3"
                      x2="16"
                      y2="3"
                      stroke={on ? meta.color : 'var(--text-muted)'}
                      strokeWidth="2"
                      strokeDasharray={meta.dash}
                    />
                  </svg>
                  {meta.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main layout: Graph + Inspector */}
      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="card-editorial overflow-x-auto rounded-2xl p-3">
          <svg
            viewBox={`0 0 ${SVG_W} ${svgHeight}`}
            className="h-auto w-full min-w-[780px]"
            role="img"
            aria-label="西方哲学史七大时代思想谱系图"
          >
            {/* Era swimlanes */}
            {ERAS.map((era, idx) => {
              const y = TOP_PAD + idx * ROW_H - 8;
              return (
                <g key={era.id}>
                  <rect
                    x="10"
                    y={y}
                    width={SVG_W - 20}
                    height={ROW_H - 12}
                    rx="12"
                    fill={
                      idx % 2 === 0
                        ? 'color-mix(in srgb, var(--bg-subtle) 48%, transparent)'
                        : 'color-mix(in srgb, var(--bg-page) 60%, transparent)'
                    }
                    stroke="var(--border-color)"
                    strokeWidth="1"
                  />
                  <rect
                    x="10"
                    y={y}
                    width="5"
                    height={ROW_H - 12}
                    rx="2.5"
                    fill={era.accentVar}
                    opacity="0.7"
                  />
                  <text
                    x="24"
                    y={y + 34}
                    fontSize="12.5"
                    fontWeight="700"
                    fill={era.accentVar}
                  >
                    {era.roman}. {SHORT_ERA_LABELS[era.id] ?? era.title}
                  </text>
                  <text x="26" y={y + 54} fontSize="10" fill="var(--text-muted)">
                    {era.period}
                  </text>
                  <text x="26" y={y + 72} fontSize="9.5" fill="var(--text-secondary)">
                    {era.philosopherIds.length} 位核心思想家
                  </text>
                </g>
              );
            })}

            {/* Edges */}
            {edges.map((e, idx) => {
              if (!enabledRelations[e.relation]) return null;
              const p1 = positions.get(e.from);
              const p2 = positions.get(e.to);
              if (!p1 || !p2) return null;

              const isDirect = e.from === selectedId || e.to === selectedId;
              const isSecondary =
                !isDirect &&
                ((directSet.has(e.from) && secondarySet.has(e.to)) ||
                  (secondarySet.has(e.from) && directSet.has(e.to)));
              const themeOk = nodeMatchesTheme(e.from) && nodeMatchesTheme(e.to);

              const opacity = isDirect
                ? 0.95
                : isSecondary
                  ? 0.42
                  : themeFilter !== 'all' && themeOk
                    ? 0.28
                    : 0.08;

              const sameRow = Math.abs(p1.y - p2.y) < 10;
              const x1 = p1.x;
              const y1 = sameRow ? p1.y - NODE_H / 2 : p1.y + NODE_H / 2;
              const x2 = p2.x;
              const y2 = sameRow ? p2.y - NODE_H / 2 : p2.y - NODE_H / 2;

              const d = sameRow
                ? `M ${x1} ${y1} Q ${(x1 + x2) / 2} ${y1 - 28}, ${x2} ${y2}`
                : `M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`;

              const meta = RELATION_META[e.relation];
              return (
                <path
                  key={`${e.from}-${e.to}-${idx}`}
                  d={d}
                  fill="none"
                  stroke={meta.color}
                  strokeWidth={isDirect ? 2.4 : isSecondary ? 1.5 : 1}
                  strokeDasharray={meta.dash}
                  opacity={opacity}
                  className="transition-opacity duration-200"
                />
              );
            })}

            {/* Nodes */}
            {PHILOSOPHERS.map((p) => {
              const pt = positions.get(p.id);
              if (!pt) return null;
              const era = ERA_MAP[p.eraId];
              const isSelected = p.id === selectedId;
              const isDirect = directSet.has(p.id);
              const isSecondary = secondarySet.has(p.id);
              const themeMatch = nodeMatchesTheme(p.id);

              const dimmed =
                !isSelected &&
                !isDirect &&
                !isSecondary &&
                (themeFilter !== 'all' ? !themeMatch : true);

              const shortName = p.name.split('（')[0].replace(/^.*·/, '');

              return (
                <g
                  key={p.id}
                  onClick={() => setSelectedId(p.id)}
                  className="cursor-pointer transition-opacity duration-200"
                  opacity={isSelected ? 1 : isDirect ? 0.96 : isSecondary ? 0.72 : dimmed ? 0.32 : 0.75}
                >
                  <rect
                    x={pt.x - NODE_W / 2}
                    y={pt.y - NODE_H / 2}
                    width={NODE_W}
                    height={NODE_H}
                    rx="9"
                    fill={
                      isSelected
                        ? era.accentVar
                        : isDirect
                          ? `color-mix(in srgb, ${era.accentVar} 14%, var(--bg-surface))`
                          : 'var(--bg-surface)'
                    }
                    stroke={
                      isSelected || isDirect
                        ? era.accentVar
                        : themeFilter !== 'all' && themeMatch
                          ? 'var(--accent-gold)'
                          : 'var(--border-strong)'
                    }
                    strokeWidth={isSelected ? 2.4 : isDirect ? 1.8 : 1.1}
                  />
                  <text
                    x={pt.x}
                    y={pt.y - 2}
                    textAnchor="middle"
                    fontSize={shortName.length >= 6 ? '10.2' : '11.5'}
                    fontWeight={isSelected || isDirect ? '700' : '500'}
                    fill={isSelected ? '#ffffff' : 'var(--text-primary)'}
                  >
                    {shortName}
                  </text>
                  <text
                    x={pt.x}
                    y={pt.y + 13}
                    textAnchor="middle"
                    fontSize="8.8"
                    fill={isSelected ? 'rgba(255,255,255,0.85)' : 'var(--text-muted)'}
                  >
                    {p.flagshipDiagramId ? '★ 交互模型' : p.years.split('–')[0].trim()}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Inspector panel */}
        {selected && selectedEra && (
          <aside className="card-editorial flex h-fit flex-col space-y-4 rounded-2xl p-5 xl:sticky xl:top-20">
            <div>
              <div className="text-[11px] font-semibold" style={{ color: selectedEra.accentVar }}>
                {selectedEra.roman}. {selectedEra.title} · {selected.years}
              </div>
              <h3 className="font-serif-editorial mt-1 text-2xl font-bold text-[var(--text-primary)]">
                {selected.name}
              </h3>
              <p className="text-xs italic text-[var(--text-muted)]">
                {selected.foreignName} · {selected.school}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {selected.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                to={`/philosopher/${selected.id}`}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-[var(--accent-terracotta)] px-3 py-2 text-xs font-semibold text-white transition hover:opacity-90"
              >
                进入精读 <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to={`/compare?ids=${selected.id},${compareTarget}`}
                className="inline-flex items-center justify-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              >
                <GitCompareArrows className="h-3.5 w-3.5" /> 发起对比
              </Link>
            </div>

            <div className="border-t border-[var(--border-color)] pt-3">
              <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                承继与回应（{incomingEdges.length}）
              </div>
              {incomingEdges.length === 0 ? (
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">源头奠基者，直接开启理性传统。</p>
              ) : (
                <div className="mt-2 space-y-2">
                  {incomingEdges.map((e) => {
                    const src = PHILOSOPHER_MAP[e.from];
                    const meta = RELATION_META[e.relation];
                    if (!src) return null;
                    return (
                      <button
                        key={`in-${e.from}`}
                        type="button"
                        onClick={() => setSelectedId(e.from)}
                        className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-2.5 text-left transition hover:border-[var(--border-strong)]"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[var(--text-primary)]">← {src.name}</span>
                          <span className="text-[10px] font-semibold" style={{ color: meta.color }}>
                            {meta.label}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                          {e.note}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="border-t border-[var(--border-color)] pt-3">
              <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                历史回响（{outgoingEdges.length}）
              </div>
              {outgoingEdges.length === 0 ? (
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">当代仍在持续塑造政治与制度讨论。</p>
              ) : (
                <div className="mt-2 space-y-2">
                  {outgoingEdges.map((e) => {
                    const dst = PHILOSOPHER_MAP[e.to];
                    const meta = RELATION_META[e.relation];
                    if (!dst) return null;
                    return (
                      <button
                        key={`out-${e.to}`}
                        type="button"
                        onClick={() => setSelectedId(e.to)}
                        className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-2.5 text-left transition hover:border-[var(--border-strong)]"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[var(--text-primary)]">{dst.name} →</span>
                          <span className="text-[10px] font-semibold" style={{ color: meta.color }}>
                            {meta.label}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                          {e.note}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
