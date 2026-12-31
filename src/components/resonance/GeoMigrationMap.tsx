import React from 'react';

interface GeoMigrationMapProps {
  activeLayerIdx: number;
  onSelectLayer: (idx: number) => void;
}

const HUBS = [
  { idx: 0, label: '米利都 / 雅典', sub: '前 6–4 世纪 · 自然与理性', x: 425, y: 205 },
  { idx: 1, label: '亚历山大港', sub: '前 3–公元 4 世纪 · 世界公民', x: 455, y: 262 },
  { idx: 2, label: '巴格达 → 托莱多', sub: '9–13 世纪 · 百年译介走廊', x: 565, y: 228 },
  { idx: 3, label: '阿姆斯特丹', sub: '17 世纪 · 思想避难飞地', x: 315, y: 120 },
  { idx: 4, label: '维也纳 / 法兰克福 → 纽约', sub: '20 世纪 · 跨大西洋大流亡', x: 112, y: 162 },
];

const ARCS: { from: [number, number]; to: [number, number]; idx: number; label: string }[] = [
  { from: [425, 205], to: [455, 262], idx: 1, label: '帝国融合' },
  { from: [455, 262], to: [565, 228], idx: 2, label: '典籍东传' },
  { from: [565, 228], to: [255, 210], idx: 2, label: '托莱多回译' },
  { from: [255, 210], to: [315, 120], idx: 3, label: '印刷与避难' },
  { from: [375, 145], to: [112, 162], idx: 4, label: '二战流亡' },
];

export const GeoMigrationMap: React.FC<GeoMigrationMapProps> = ({
  activeLayerIdx,
  onSelectLayer,
}) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--accent-gold)]/30 bg-[var(--bg-page)]/85 p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[var(--accent-gold)]">
          地中海—欧洲—大西洋哲学迁徙星图（点击枢纽同步切换解码镜头）
        </span>
        <span className="text-[11px] text-[var(--text-muted)]">
          当前枢纽：{HUBS[activeLayerIdx]?.label ?? HUBS[0].label}
        </span>
      </div>

      <svg
        viewBox="0 0 660 310"
        className="h-auto w-full"
        aria-label="西方哲学时空迁徙地图"
      >
        {/* Subtle sea backdrop */}
        <rect width="660" height="310" rx="14" fill="color-mix(in srgb, var(--accent-ultramarine) 5%, var(--bg-surface))" />

        {/* Stylized landmass silhouettes (North America east coast, Europe, North Africa, Near East) */}
        <path
          d="M 20,90 Q 95,95 130,135 Q 145,175 110,220 Q 75,260 25,270 Z"
          fill="color-mix(in srgb, var(--border-strong) 34%, var(--bg-page))"
          stroke="var(--border-strong)"
          strokeWidth="0.9"
        />
        <path
          d="M 235,195 Q 255,140 295,112 Q 330,90 385,95 Q 435,105 470,135 Q 455,180 420,205 Q 375,185 335,205 Q 285,220 235,195 Z"
          fill="color-mix(in srgb, var(--border-strong) 36%, var(--bg-page))"
          stroke="var(--border-strong)"
          strokeWidth="0.9"
        />
        <path
          d="M 235,245 Q 340,235 455,245 Q 535,240 620,210 L 635,295 L 220,295 Z"
          fill="color-mix(in srgb, var(--border-strong) 26%, var(--bg-page))"
          stroke="var(--border-strong)"
          strokeWidth="0.9"
        />
        <path
          d="M 465,145 Q 545,135 615,175 L 620,245 Q 555,250 480,220 Z"
          fill="color-mix(in srgb, var(--border-strong) 30%, var(--bg-page))"
          stroke="var(--border-strong)"
          strokeWidth="0.9"
        />

        {/* Secondary European markers (Toledo & Vienna/Frankfurt) */}
        <circle cx={255} cy={210} r={4} fill="var(--text-muted)" opacity={0.65} />
        <text x={255} y={226} textAnchor="middle" fontSize={9} fill="var(--text-muted)">
          托莱多
        </text>
        <circle cx={375} cy={145} r={4} fill="var(--text-muted)" opacity={0.65} />
        <text x={375} y={136} textAnchor="middle" fontSize={9} fill="var(--text-muted)">
          维也纳 / 法兰克福
        </text>

        {/* Migration arcs */}
        {ARCS.map((arc, i) => {
          const [x1, y1] = arc.from;
          const [x2, y2] = arc.to;
          const mx = (x1 + x2) / 2;
          const my = Math.min(y1, y2) - 28;
          const active = activeLayerIdx >= arc.idx;
          return (
            <path
              key={i}
              d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
              fill="none"
              stroke={active ? 'var(--accent-gold)' : 'var(--border-strong)'}
              strokeWidth={active ? 2.4 : 1.3}
              strokeDasharray={active ? '6 4' : '4 5'}
              opacity={active ? 0.92 : 0.45}
            />
          );
        })}

        {/* Primary hubs */}
        {HUBS.map((hub) => {
          const isCurrent = activeLayerIdx === hub.idx;
          return (
            <g
              key={hub.label}
              role="button"
              tabIndex={0}
              className="cursor-pointer"
              onClick={() => onSelectLayer(hub.idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectLayer(hub.idx);
                }
              }}
            >
              {isCurrent && (
                <circle cx={hub.x} cy={hub.y} r={16} fill="var(--accent-terracotta)" opacity={0.2} />
              )}
              <circle
                cx={hub.x}
                cy={hub.y}
                r={isCurrent ? 9 : 6.5}
                fill={isCurrent ? 'var(--accent-terracotta)' : 'var(--accent-gold)'}
                stroke="var(--bg-surface)"
                strokeWidth={2}
              />
              <text
                x={hub.x}
                y={hub.y + (hub.idx === 1 ? 22 : -14)}
                textAnchor="middle"
                fontSize={10.5}
                fontWeight={isCurrent ? 700 : 600}
                fill={isCurrent ? 'var(--accent-terracotta)' : 'var(--text-primary)'}
              >
                {hub.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
