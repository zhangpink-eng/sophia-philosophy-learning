import React, { useState } from 'react';

const LAYERS = [
  {
    id: 0,
    title: '常识信念',
    tag: '待检验',
    lost: '传统书本权威、道听途说、未经反思的习惯偏见。',
    remains: '感官、身体、物理世界、数学真理、自我',
    note: '笛卡尔从暖炉旁起步，先把所有道听途说与权威偏见逐出知识殿堂。',
    color: 'var(--text-muted)',
  },
  {
    id: 1,
    title: '感官怀疑',
    tag: '剥离层 I',
    lost: '眼耳鼻舌的直接报告（水里弯曲的筷子、远方模糊的高塔）。',
    remains: '此刻坐着烤火的身体、物理空间、数学真理、自我',
    note: '凡是曾经欺骗过我哪怕一次的东西，明智的做法就是不再完全信任它！',
    color: 'var(--accent-ochre)',
  },
  {
    id: 2,
    title: '梦境怀疑',
    tag: '剥离层 II',
    lost: '“我此刻清醒坐在房间里”的身体与外部物理世界确定性。',
    remains: '2 + 3 = 5 等简单数学与几何公理、自我',
    note: '你在梦里也觉得火很烫、手很真实。凭什么绝对确信此刻不是在做一场逼真的大梦？',
    color: 'var(--accent-terracotta)',
  },
  {
    id: 3,
    title: '恶魔欺骗',
    tag: '剥离层 III',
    lost: '连数学公式、天空与时间感都可能由全能恶魔伪造！',
    remains: '唯一基石：我正在怀疑 → 我思故我在！',
    note: '到达怀疑最深谷底的瞬间，奇迹亮起：即便恶魔骗我一切，那个“正在受骗的我”本身必然存在！',
    color: 'var(--accent-ultramarine)',
  },
];

export const DescartesDoubtDiagram: React.FC = () => {
  const [depth, setDepth] = useState(3);
  const current = LAYERS[depth];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {LAYERS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setDepth(l.id)}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
              style={{
                backgroundColor: depth === l.id ? `color-mix(in srgb, ${l.color} 16%, var(--bg-surface))` : 'var(--bg-surface)',
                borderColor: depth === l.id ? l.color : 'var(--border-color)',
                color: depth === l.id ? l.color : 'var(--text-secondary)',
              }}
            >
              {l.tag}：{l.title}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 230" className="w-full" role="img" aria-label="笛卡尔普遍怀疑阶梯">
          {[
            { label: '常识权威与习惯', idx: 0, w: 620, y: 20, color: 'var(--text-muted)' },
            { label: '感官经验（视觉 · 听觉 · 触觉）', idx: 1, w: 500, y: 66, color: 'var(--accent-ochre)' },
            { label: '身体与外部物理空间（梦境怀疑）', idx: 2, w: 380, y: 112, color: 'var(--accent-terracotta)' },
            { label: '数学与简单逻辑（欺骗恶魔怀疑）', idx: 3, w: 260, y: 158, color: 'var(--accent-plum)' },
          ].map((row) => {
            const stripped = row.idx <= depth && depth > 0;
            const x = 380 - row.w / 2;
            return (
              <g key={row.idx} onClick={() => setDepth(row.idx)} className="cursor-pointer">
                <rect
                  x={x}
                  y={row.y}
                  width={row.w}
                  height="36"
                  rx="8"
                  fill={stripped ? 'transparent' : `color-mix(in srgb, ${row.color} 15%, var(--bg-surface))`}
                  stroke={stripped ? 'var(--border-color)' : row.color}
                  strokeWidth={stripped ? 1.2 : 1.8}
                  strokeDasharray={stripped ? '5 4' : undefined}
                  opacity={stripped ? 0.5 : 1}
                />
                <text
                  x="380"
                  y={row.y + 23}
                  textAnchor="middle"
                  fontSize="12"
                  fill={stripped ? 'var(--text-muted)' : 'var(--text-primary)'}
                  textDecoration={stripped ? 'line-through' : undefined}
                >
                  {row.label}
                </text>
              </g>
            );
          })}

          {/* Unshakeable core */}
          <rect
            x="245"
            y="198"
            width="270"
            height="28"
            rx="14"
            fill={depth === 3 ? 'var(--accent-ultramarine)' : 'color-mix(in srgb, var(--accent-ultramarine) 18%, var(--bg-surface))'}
            stroke="var(--accent-ultramarine)"
            strokeWidth="2"
          />
          <text
            x="380"
            y="216"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill={depth === 3 ? 'var(--bg-surface)' : 'var(--accent-ultramarine)'}
          >
            COGITO, ERGO SUM · 我思故我在
          </text>
        </svg>
      </div>

      <div
        className="rounded-xl border p-4 text-sm leading-relaxed"
        style={{
          backgroundColor: `color-mix(in srgb, ${current.color} 10%, var(--bg-surface))`,
          borderColor: `color-mix(in srgb, ${current.color} 32%, transparent)`,
        }}
      >
        <div className="font-serif-editorial text-base font-semibold" style={{ color: current.color }}>
          {current.tag} · {current.title}
        </div>
        <p className="mt-1 text-[var(--text-primary)]"><strong>被暂时怀疑：</strong>{current.lost}</p>
        <p className="mt-1 text-[var(--text-primary)]"><strong>依然留存：</strong>{current.remains}</p>
        <p className="mt-1.5 text-[var(--text-secondary)]">{current.note}</p>
      </div>
    </div>
  );
};
