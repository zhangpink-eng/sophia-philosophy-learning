import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Network } from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import { PHILOSOPHER_MAP } from '../../data/philosophers';
import { CLASSIC_READING_MAP } from '../../data/classicReadings';
import { GLOSSARY_MAP } from '../../data/glossary';

type NodeKind = 'thinker' | 'reading' | 'note' | 'term';

interface StarNode {
  id: string;
  label: string;
  kind: NodeKind;
  detail: string;
  link?: string;
  x: number;
  y: number;
}

interface StarEdge {
  from: string;
  to: string;
}

const KIND_STYLE: Record<NodeKind, { color: string; badge: string; radius: number }> = {
  thinker: { color: 'var(--accent-terracotta)', badge: '思想家', radius: 13 },
  reading: { color: 'var(--accent-gold)', badge: '细读原典', radius: 11 },
  note: { color: 'var(--accent-ultramarine)', badge: '我的批注/随笔', radius: 9 },
  term: { color: 'var(--accent-sage)', badge: '收藏术语', radius: 8 },
};

const SAMPLE_NODES: Omit<StarNode, 'x' | 'y'>[] = [
  { id: 't:plato', label: '柏拉图', kind: 'thinker', detail: '洞穴寓言与理念世界', link: '/philosopher/plato' },
  { id: 't:descartes', label: '笛卡尔', kind: 'thinker', detail: '普遍怀疑与我思起点', link: '/philosopher/descartes' },
  { id: 't:kant', label: '康德', kind: 'thinker', detail: '先天综合与绝对命令', link: '/philosopher/kant' },
  { id: 'r:cave', label: '《理想国》洞穴', kind: 'reading', detail: '示例细读：为什么灵魂转向会疼痛？', link: '/reader/plato-cave' },
  { id: 'r:hamlet', label: '《哈姆雷特》', kind: 'reading', detail: '跨界共振：生存还是毁灭与现代自我', link: '/reader/res-hamlet-doubt' },
  { id: 'g:eidos', label: '理念 / 相', kind: 'term', detail: '超越感官流变的永恒原型', link: '/glossary?q=理念' },
  { id: 'g:cogito', label: '我思', kind: 'term', detail: '怀疑尽头的唯一确定基石', link: '/glossary?q=我思' },
  { id: 'n:sample1', label: '“影子”与信息茧房', kind: 'note', detail: '示例批注：洞穴寓言和今天短视频推荐流惊人相似。', link: '/reader/plato-cave' },
  { id: 'n:sample2', label: '疑梦与怀疑', kind: 'note', detail: '示例批注：莎士比亚早于笛卡尔 40 年演活了自我怀疑。', link: '/reader/res-hamlet-doubt' },
];

const SAMPLE_EDGES: StarEdge[] = [
  { from: 't:plato', to: 'r:cave' },
  { from: 't:plato', to: 'g:eidos' },
  { from: 'r:cave', to: 'n:sample1' },
  { from: 't:descartes', to: 'r:hamlet' },
  { from: 't:descartes', to: 'g:cogito' },
  { from: 'r:hamlet', to: 'n:sample2' },
  { from: 'n:sample1', to: 'g:cogito' },
  { from: 't:kant', to: 'g:cogito' },
  { from: 't:kant', to: 't:descartes' },
];

function layoutCircle(items: Omit<StarNode, 'x' | 'y'>[]): StarNode[] {
  const cx = 320;
  const cy = 175;
  return items.map((item, idx) => {
    const angle = (-90 + (360 / Math.max(1, items.length)) * idx) * (Math.PI / 180);
    const rx = item.kind === 'thinker' ? 115 : item.kind === 'reading' ? 185 : 230;
    const ry = item.kind === 'thinker' ? 75 : item.kind === 'reading' ? 112 : 132;
    return {
      ...item,
      x: Number((cx + Math.cos(angle) * rx).toFixed(1)),
      y: Number((cy + Math.sin(angle) * ry).toFixed(1)),
    };
  });
}

export const AnnotationStarGraph: React.FC = () => {
  const { notes, readingAnnotations, bookmarkedTerms, customReadings } = useStudy();
  const realCount =
    Object.keys(notes).length + Object.keys(readingAnnotations).length + bookmarkedTerms.length;

  const [useSample, setUseSample] = useState(realCount < 2);
  const [activeId, setActiveId] = useState<string | null>(null);

  const { nodes, edges, isSampleView } = useMemo(() => {
    if (useSample || realCount === 0) {
      return {
        nodes: layoutCircle(SAMPLE_NODES),
        edges: SAMPLE_EDGES,
        isSampleView: true,
      };
    }

    const nodeMap = new Map<string, Omit<StarNode, 'x' | 'y'>>();
    const edgeList: StarEdge[] = [];

    const addNode = (n: Omit<StarNode, 'x' | 'y'>) => {
      if (!nodeMap.has(n.id)) nodeMap.set(n.id, n);
    };

    Object.entries(notes)
      .slice(0, 6)
      .forEach(([pid, n]) => {
        const thinker = PHILOSOPHER_MAP[pid];
        if (thinker) {
          addNode({
            id: `t:${pid}`,
            label: thinker.name.split('（')[0],
            kind: 'thinker',
            detail: thinker.oneLineQuestion,
            link: `/philosopher/${pid}`,
          });
        }
        addNode({
          id: `note:${pid}`,
          label: `${(thinker?.name.split('（')[0] ?? pid)}随笔`,
          kind: 'note',
          detail: n.text.slice(0, 110),
          link: `/philosopher/${pid}`,
        });
        if (thinker) edgeList.push({ from: `t:${pid}`, to: `note:${pid}` });
      });

    Object.entries(readingAnnotations)
      .slice(0, 6)
      .forEach(([key, ann]) => {
        const [rid] = key.split('::');
        const reading = CLASSIC_READING_MAP[rid] ?? customReadings.find((r) => r.id === rid);
        if (reading) {
          addNode({
            id: `r:${rid}`,
            label: reading.workTitle.slice(0, 10),
            kind: 'reading',
            detail: reading.title,
            link: `/reader/${rid}`,
          });
          if (reading.philosopherId && PHILOSOPHER_MAP[reading.philosopherId]) {
            const p = PHILOSOPHER_MAP[reading.philosopherId];
            addNode({
              id: `t:${p.id}`,
              label: p.name.split('（')[0],
              kind: 'thinker',
              detail: p.oneLineQuestion,
              link: `/philosopher/${p.id}`,
            });
            edgeList.push({ from: `t:${p.id}`, to: `r:${rid}` });
          }
          addNode({
            id: `ann:${key}`,
            label: `批注·${reading.workTitle.slice(0, 6)}`,
            kind: 'note',
            detail: ann.text.slice(0, 110),
            link: `/reader/${rid}`,
          });
          edgeList.push({ from: `r:${rid}`, to: `ann:${key}` });
        }
      });

    bookmarkedTerms.slice(0, 6).forEach((tid) => {
      const term = GLOSSARY_MAP[tid];
      if (!term) return;
      addNode({
        id: `g:${tid}`,
        label: term.term.split('/')[0].trim(),
        kind: 'term',
        detail: term.definition.slice(0, 90),
        link: `/glossary?q=${encodeURIComponent(term.term)}`,
      });
      term.relatedPhilosopherIds.forEach((pid) => {
        if (nodeMap.has(`t:${pid}`)) {
          edgeList.push({ from: `g:${tid}`, to: `t:${pid}` });
        }
      });
    });

    const arr = Array.from(nodeMap.values()).slice(0, 16);
    const validIds = new Set(arr.map((n) => n.id));
    return {
      nodes: layoutCircle(arr),
      edges: edgeList.filter((e) => validIds.has(e.from) && validIds.has(e.to)),
      isSampleView: false,
    };
  }, [bookmarkedTerms, customReadings, notes, readingAnnotations, realCount, useSample]);

  const nodeById = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);
  const selected = activeId ? nodeById.get(activeId) ?? null : null;

  return (
    <div className="card-editorial space-y-4 rounded-3xl p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-ultramarine)]">
            <Network className="h-3.5 w-3.5" /> 个人批注双链星图
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {isSampleView
              ? '当前展示示例星图；写下 2 条以上随笔、批注或收藏术语后，会自动编织你的真实思考网络。'
              : `已自动关联 ${nodes.length} 个思想节点与 ${edges.length} 条思考连线，点击任意星点查看详情。`}
          </p>
        </div>

        {realCount > 0 && (
          <button
            type="button"
            onClick={() => {
              setUseSample((v) => !v);
              setActiveId(null);
            }}
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
          >
            {isSampleView ? '切回我的真实星图' : '预览示例星图'}
          </button>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)]/80">
        <svg viewBox="0 0 640 350" className="h-auto w-full" aria-label="个人批注双链星图">
          {edges.map((e, i) => {
            const a = nodeById.get(e.from);
            const b = nodeById.get(e.to);
            if (!a || !b) return null;
            const highlighted = activeId && (e.from === activeId || e.to === activeId);
            return (
              <line
                key={`${e.from}-${e.to}-${i}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={highlighted ? 'var(--accent-gold)' : 'var(--border-strong)'}
                strokeOpacity={activeId ? (highlighted ? 0.95 : 0.18) : 0.5}
                strokeWidth={highlighted ? 2.2 : 1.1}
              />
            );
          })}

          {nodes.map((node) => {
            const st = KIND_STYLE[node.kind];
            const isSel = activeId === node.id;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                className="cursor-pointer"
                onClick={() => setActiveId(isSel ? null : node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(isSel ? null : node.id);
                  }
                }}
              >
                {isSel && (
                  <circle cx={node.x} cy={node.y} r={st.radius + 7} fill={st.color} opacity={0.18} />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={st.radius}
                  fill={st.color}
                  stroke="var(--bg-surface)"
                  strokeWidth={2}
                />
                <text
                  x={node.x}
                  y={node.y + st.radius + 14}
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize={11}
                  fontWeight={isSel ? 700 : 500}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-[11px] text-[var(--text-secondary)]">
        {(Object.keys(KIND_STYLE) as NodeKind[]).map((k) => (
          <span key={k} className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: KIND_STYLE[k].color }} />
            {KIND_STYLE[k].badge}
          </span>
        ))}
      </div>

      {selected && (
        <div className="animate-fade-up flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[var(--accent-gold)]/45 bg-[color-mix(in_srgb,var(--accent-gold)_8%,var(--bg-surface))] p-4 text-xs">
          <div className="max-w-2xl space-y-1">
            <div className="flex items-center gap-2">
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-semibold text-white"
                style={{ backgroundColor: KIND_STYLE[selected.kind].color }}
              >
                {KIND_STYLE[selected.kind].badge}
              </span>
              <span className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                {selected.label}
              </span>
            </div>
            <p className="leading-relaxed text-[var(--text-secondary)]">{selected.detail}</p>
          </div>
          {selected.link && (
            <Link
              to={selected.link}
              className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[var(--accent-gold)] px-3.5 py-2 font-semibold text-white hover:opacity-92"
            >
              打开条目 <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
};
