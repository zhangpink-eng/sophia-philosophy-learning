import React, { useState } from 'react';

const LAYERS = [
  {
    id: 'labor',
    title: '劳动 (Labor)',
    sub: '生物生存循环 · 消费与维持',
    desc: '维持肉体生命所必需的重复性活动（吃饭、劳作、生产与消耗），随做随消，不留下持久世界。',
    color: 'var(--accent-ochre)',
  },
  {
    id: 'work',
    title: '工作 (Work)',
    sub: '制造器物 · 建造持久人工世界',
    desc: '工匠与工程师制造桌椅、桥梁、法律文本与艺术品，为易逝的人类提供稳定可居住的共同空间。',
    color: 'var(--accent-ultramarine)',
  },
  {
    id: 'action',
    title: '行动 (Action)',
    sub: '公共领域 · 言辞与重新开始',
    desc: '唯一不依赖物而直接发生在人与人之间的最高维度！通过自由辩论与公开行动展现独特自我，践行“诞生性”。',
    color: 'var(--accent-gold)',
  },
];

export const ArendtBanalityDiagram: React.FC = () => {
  const [selected, setSelected] = useState('action');
  const [thoughtless, setThoughtless] = useState(false);
  const current = LAYERS.find((l) => l.id === selected) ?? LAYERS[2];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {LAYERS.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setSelected(l.id)}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
              style={{
                backgroundColor: selected === l.id ? `color-mix(in srgb, ${l.color} 15%, var(--bg-surface))` : 'var(--bg-surface)',
                borderColor: selected === l.id ? l.color : 'var(--border-color)',
                color: selected === l.id ? l.color : 'var(--text-secondary)',
              }}
            >
              {l.title}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setThoughtless((t) => !t)}
          className="rounded-full border px-3 py-1 text-xs font-semibold transition"
          style={{
            backgroundColor: thoughtless
              ? 'color-mix(in srgb, var(--accent-terracotta) 18%, var(--bg-surface))'
              : 'var(--bg-surface)',
            borderColor: thoughtless ? 'var(--accent-terracotta)' : 'var(--border-strong)',
            color: thoughtless ? 'var(--accent-terracotta)' : 'var(--text-primary)',
          }}
        >
          {thoughtless ? '⚠ 警示：停止思考（平庸之恶触发）' : '模拟开关：切断独立思考'}
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 215" className="w-full" role="img" aria-label="阿伦特积极生活与平庸之恶">
          {/* Left: Vita Activa Pyramid */}
          <text x="200" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-secondary)">
            《人的境况》· 积极生活三层级
          </text>
          {[
            { id: 'action', y: 40, w: 200, color: 'var(--accent-gold)', label: '3. 行动 (Action) · 公共政治' },
            { id: 'work', y: 96, w: 270, color: 'var(--accent-ultramarine)', label: '2. 工作 (Work) · 建造器物' },
            { id: 'labor', y: 152, w: 340, color: 'var(--accent-ochre)', label: '1. 劳动 (Labor) · 生存循环' },
          ].map((row) => {
            const isSel = selected === row.id;
            const dimmed = thoughtless && row.id === 'action';
            return (
              <g key={row.id} onClick={() => setSelected(row.id)} className="cursor-pointer">
                <rect
                  x={200 - row.w / 2}
                  y={row.y}
                  width={row.w}
                  height="44"
                  rx="10"
                  fill={dimmed ? 'transparent' : isSel ? `color-mix(in srgb, ${row.color} 20%, var(--bg-surface))` : 'var(--bg-surface)'}
                  stroke={dimmed ? 'var(--accent-terracotta)' : row.color}
                  strokeWidth={isSel ? 2.4 : 1.3}
                  strokeDasharray={dimmed ? '5 4' : undefined}
                  opacity={dimmed ? 0.5 : 1}
                />
                <text
                  x="200"
                  y={row.y + 27}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight={isSel ? '700' : '500'}
                  fill={dimmed ? 'var(--accent-terracotta)' : 'var(--text-primary)'}
                >
                  {dimmed ? '公共行动被彻底关闭' : row.label}
                </text>
              </g>
            );
          })}

          {/* Right: Banality of evil chain */}
          <line x1="400" y1="30" x2="400" y2="196" stroke="var(--border-color)" strokeDasharray="4 4" />
          <text x="580" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={thoughtless ? 'var(--accent-terracotta)' : 'var(--text-secondary)'}>
            {thoughtless ? '平庸之恶传导链（已激活）' : '道德防线（保持独立思考中）'}
          </text>

          {[
            { y: 42, title: thoughtless ? '停止与内心对话' : '清醒的苏格拉底式自省' },
            { y: 98, title: thoughtless ? '套话 + 机械服从流程 KPI' : '拒绝盲从：设身处地想象他者' },
            { y: 154, title: thoughtless ? '普通职员铸成平庸之恶' : '守住“无人有权利服从”底线' },
          ].map((box, i) => (
            <g key={i}>
              {i > 0 && (
                <line
                  x1="580"
                  y1={box.y - 16}
                  x2="580"
                  y2={box.y}
                  stroke={thoughtless ? 'var(--accent-terracotta)' : 'var(--accent-sage)'}
                  strokeWidth="2"
                />
              )}
              <rect
                x="435"
                y={box.y}
                width="290"
                height="40"
                rx="10"
                fill={
                  thoughtless
                    ? 'color-mix(in srgb, var(--accent-terracotta) 16%, var(--bg-surface))'
                    : 'color-mix(in srgb, var(--accent-sage) 11%, var(--bg-surface))'
                }
                stroke={thoughtless ? 'var(--accent-terracotta)' : 'var(--accent-sage)'}
                strokeWidth="1.6"
              />
              <text x="580" y={box.y + 25} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">
                {box.title}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div
        className="rounded-xl border p-4 text-sm leading-relaxed"
        style={{
          backgroundColor: thoughtless
            ? 'color-mix(in srgb, var(--accent-terracotta) 10%, var(--bg-surface))'
            : `color-mix(in srgb, ${current.color} 10%, var(--bg-surface))`,
          borderColor: thoughtless
            ? 'color-mix(in srgb, var(--accent-terracotta) 35%, transparent)'
            : `color-mix(in srgb, ${current.color} 35%, transparent)`,
        }}
      >
        {thoughtless ? (
          <p>
            <strong className="text-[var(--accent-terracotta)]">平庸之恶警示：</strong>
            当人以“我只是按规矩办事、大家都在这么干”关闭独立思考与公共行动，再普通不过的守法公民也能成为巨大系统性灾难的润滑齿轮。
          </p>
        ) : (
          <p>
            <strong style={{ color: current.color }}>{current.title} · {current.sub}：</strong>
            {current.desc}
          </p>
        )}
      </div>
    </div>
  );
};
