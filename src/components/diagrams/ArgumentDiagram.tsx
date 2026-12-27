import React, { useMemo, useState } from 'react';
import type { ArgumentGraph, ArgumentNodeKind } from '../../types/philosophy';

interface Props {
  graph: ArgumentGraph;
}

const KIND_META: Record<
  ArgumentNodeKind,
  { label: string; color: string; bg: string }
> = {
  premise: {
    label: '核心前提',
    color: 'var(--accent-ultramarine)',
    bg: 'color-mix(in srgb, var(--accent-ultramarine) 12%, var(--bg-surface))',
  },
  inference: {
    label: '推演环节',
    color: 'var(--accent-gold)',
    bg: 'color-mix(in srgb, var(--accent-gold) 14%, var(--bg-surface))',
  },
  conclusion: {
    label: '核心结论',
    color: 'var(--accent-sage)',
    bg: 'color-mix(in srgb, var(--accent-sage) 14%, var(--bg-surface))',
  },
  objection: {
    label: '反驳与张力',
    color: 'var(--accent-terracotta)',
    bg: 'color-mix(in srgb, var(--accent-terracotta) 12%, var(--bg-surface))',
  },
};

export const ArgumentDiagram: React.FC<Props> = ({ graph }) => {
  const [selectedId, setSelectedId] = useState<string>(
    graph.nodes.find((n) => n.kind === 'conclusion')?.id ?? graph.nodes[0]?.id ?? '',
  );

  const layout = useMemo(() => {
    const premises = graph.nodes.filter((n) => n.kind === 'premise');
    const inferences = graph.nodes.filter((n) => n.kind === 'inference');
    const conclusions = graph.nodes.filter((n) => n.kind === 'conclusion');
    const objections = graph.nodes.filter((n) => n.kind === 'objection');

    const pos = new Map<string, { x: number; y: number }>();
    const w = 188;
    const h = 76;

    const placeCol = (arr: typeof graph.nodes, cx: number) => {
      const gap = 22;
      const totalH = arr.length * h + Math.max(0, arr.length - 1) * gap;
      const startY = Math.max(24, (280 - totalH) / 2);
      arr.forEach((n, idx) => {
        pos.set(n.id, { x: cx - w / 2, y: startY + idx * (h + gap) });
      });
    };

    placeCol(premises, 114);
    placeCol(inferences, 356);
    placeCol(conclusions, 598);
    placeCol(objections, 836);

    return { pos, w, h };
  }, [graph]);

  const selectedNode = graph.nodes.find((n) => n.id === selectedId) ?? graph.nodes[0];

  const connectedIds = useMemo(() => {
    const s = new Set<string>([selectedId]);
    graph.edges.forEach((e) => {
      if (e.from === selectedId || e.to === selectedId) {
        s.add(e.from);
        s.add(e.to);
      }
    });
    return s;
  }, [graph, selectedId]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-serif-editorial text-lg font-semibold text-[var(--text-primary)]">
            {graph.title}
          </h4>
          <p className="text-xs text-[var(--text-secondary)]">{graph.subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-[11px]">
          {(['premise', 'inference', 'conclusion', 'objection'] as ArgumentNodeKind[]).map((k) => (
            <span
              key={k}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5"
              style={{
                backgroundColor: KIND_META[k].bg,
                color: KIND_META[k].color,
                border: `1px solid color-mix(in srgb, ${KIND_META[k].color} 30%, transparent)`,
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: KIND_META[k].color }}
              />
              {KIND_META[k].label}
            </span>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/70 p-2">
        <svg viewBox="0 0 950 280" className="w-full h-auto" role="img" aria-label={graph.title}>
          <defs>
            <marker
              id="arg-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <path d="M0,1 L7,4 L0,7 Z" fill="var(--border-strong)" />
            </marker>
            <marker
              id="arg-arrow-active"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-gold)" />
            </marker>
            <marker
              id="arg-arrow-challenge"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-terracotta)" />
            </marker>
          </defs>

          {/* Column header labels */}
          {[
            { x: 114, t: 'PREMISES · 前提' },
            { x: 356, t: 'INFERENCE · 推演' },
            { x: 598, t: 'CONCLUSION · 结论' },
            { x: 836, t: 'CRITIQUE · 反驳' },
          ].map((col) => (
            <text
              key={col.t}
              x={col.x}
              y="18"
              textAnchor="middle"
              fontSize="10"
              letterSpacing="0.08em"
              fill="var(--text-muted)"
            >
              {col.t}
            </text>
          ))}

          {/* Edges */}
          {graph.edges.map((e, idx) => {
            const p1 = layout.pos.get(e.from);
            const p2 = layout.pos.get(e.to);
            if (!p1 || !p2) return null;
            const isActive = e.from === selectedId || e.to === selectedId;
            const isChallenge = e.relation === 'challenges';
            const x1 = isChallenge ? p1.x : p1.x + layout.w;
            const y1 = p1.y + layout.h / 2;
            const x2 = isChallenge ? p2.x + layout.w : p2.x;
            const y2 = p2.y + layout.h / 2;
            const mx = (x1 + x2) / 2;
            return (
              <path
                key={idx}
                d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                fill="none"
                stroke={
                  isChallenge
                    ? 'var(--accent-terracotta)'
                    : isActive
                      ? 'var(--accent-gold)'
                      : 'var(--border-strong)'
                }
                strokeWidth={isActive ? 2.4 : 1.5}
                strokeDasharray={isChallenge ? '5 4' : undefined}
                opacity={isActive ? 1 : 0.45}
                markerEnd={
                  isChallenge
                    ? 'url(#arg-arrow-challenge)'
                    : isActive
                      ? 'url(#arg-arrow-active)'
                      : 'url(#arg-arrow)'
                }
              />
            );
          })}

          {/* Nodes */}
          {graph.nodes.map((n) => {
            const p = layout.pos.get(n.id);
            if (!p) return null;
            const meta = KIND_META[n.kind];
            const isSelected = n.id === selectedId;
            const isRelated = connectedIds.has(n.id);
            return (
              <g
                key={n.id}
                onClick={() => setSelectedId(n.id)}
                className="cursor-pointer transition-opacity duration-200"
                opacity={isRelated ? 1 : 0.5}
              >
                <rect
                  x={p.x}
                  y={p.y}
                  width={layout.w}
                  height={layout.h}
                  rx="10"
                  fill={isSelected ? meta.bg : 'var(--bg-surface)'}
                  stroke={isSelected ? meta.color : 'var(--border-strong)'}
                  strokeWidth={isSelected ? 2.2 : 1.2}
                />
                <rect
                  x={p.x}
                  y={p.y}
                  width="5"
                  height={layout.h}
                  rx="3"
                  fill={meta.color}
                />
                <text
                  x={p.x + 16}
                  y={p.y + 22}
                  fontSize="10"
                  fontWeight="600"
                  fill={meta.color}
                >
                  {meta.label}
                </text>
                <foreignObject x={p.x + 14} y={p.y + 28} width={layout.w - 22} height={44}>
                  <div
                    style={{
                      fontSize: '12px',
                      lineHeight: '1.35',
                      fontWeight: isSelected ? 600 : 500,
                      color: 'var(--text-primary)',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {n.label}
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
      </div>

      {selectedNode && (
        <div
          className="rounded-xl border p-4 transition-all"
          style={{
            backgroundColor: KIND_META[selectedNode.kind].bg,
            borderColor: `color-mix(in srgb, ${KIND_META[selectedNode.kind].color} 35%, transparent)`,
          }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span style={{ color: KIND_META[selectedNode.kind].color }}>
              [{KIND_META[selectedNode.kind].label}]
            </span>
            <span className="text-[var(--text-primary)]">{selectedNode.label}</span>
          </div>
          <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
            {selectedNode.summary}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
            {selectedNode.detail}
          </p>
        </div>
      )}
    </div>
  );
};
