import React, { useState } from 'react';

const PHASES = [
  {
    id: 'memory',
    label: '过去的当下 · 记忆',
    latin: 'Praesens de praeteritis',
    x: 170,
    color: 'var(--accent-ultramarine)',
    desc: '过去的事物本身早已消逝，但它留下的**印象**仍活在此刻的心灵里。我们所测量的“过去”，其实是此刻的记忆（Memoria）。',
  },
  {
    id: 'attention',
    label: '现在的当下 · 注意',
    latin: 'Praesens de praesentibus',
    x: 380,
    color: 'var(--accent-gold)',
    desc: '无长度的物理“此刻”如刀锋掠过；唯有心灵的**专注凝视（Contuitus）**将这一瞬锚定在意识中心。',
  },
  {
    id: 'expectation',
    label: '未来的当下 · 期待',
    latin: 'Praesens de futuris',
    x: 590,
    color: 'var(--accent-terracotta)',
    desc: '未来还没有到来，但我们已在心中预先勾勒出黎明将升起的征兆——那是此刻心灵里的期待（Expectatio）。',
  },
];

export const AugustineTimeDiagram: React.FC = () => {
  const [selected, setSelected] = useState('attention');
  const [poemStep, setPoemStep] = useState(2);
  const words = ['床前', '明月', '光', '疑是', '地上霜'];

  const current = PHASES.find((p) => p.id === selected) ?? PHASES[1];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-[var(--text-secondary)]">
          点击时间节点，或切换朗诵诗句位置，体验“心灵的伸展 (Distentio Animi)”
        </span>
        <div className="flex gap-1.5">
          {words.map((w, i) => (
            <button
              key={w}
              type="button"
              onClick={() => setPoemStep(i)}
              className="rounded-md border px-2.5 py-1 text-xs font-medium transition"
              style={{
                backgroundColor:
                  poemStep === i
                    ? 'color-mix(in srgb, var(--accent-gold) 18%, var(--bg-surface))'
                    : 'var(--bg-surface)',
                borderColor: poemStep === i ? 'var(--accent-gold)' : 'var(--border-color)',
                color: poemStep < i ? 'var(--accent-terracotta)' : poemStep > i ? 'var(--accent-ultramarine)' : 'var(--accent-gold)',
              }}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 220" className="w-full" role="img" aria-label="奥古斯丁心理时间的三重当下">
          {/* Outer mind container */}
          <rect
            x="48"
            y="24"
            width="664"
            height="172"
            rx="86"
            fill="color-mix(in srgb, var(--accent-gold) 7%, var(--bg-surface))"
            stroke="var(--accent-gold)"
            strokeWidth="1.6"
            strokeDasharray="6 4"
          />
          <text x="380" y="50" textAnchor="middle" fontSize="11" letterSpacing="0.08em" fill="var(--accent-gold)" fontWeight="600">
            心灵的伸展 · DISTENTIO ANIMI
          </text>

          {/* Horizontal flow */}
          <line x1="120" y1="114" x2="640" y2="114" stroke="var(--border-strong)" strokeWidth="2.5" />

          {PHASES.map((p) => {
            const isSel = selected === p.id;
            return (
              <g key={p.id} onClick={() => setSelected(p.id)} className="cursor-pointer">
                <circle
                  cx={p.x}
                  cy="114"
                  r={isSel ? 34 : 26}
                  fill={`color-mix(in srgb, ${p.color} ${isSel ? 22 : 10}%, var(--bg-surface))`}
                  stroke={p.color}
                  strokeWidth={isSel ? 2.6 : 1.6}
                />
                <text x={p.x} y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill={p.color}>
                  {p.id === 'memory' ? '记忆' : p.id === 'attention' ? '注意' : '期待'}
                </text>
                <text x={p.x} y="127" textAnchor="middle" fontSize="9.5" fill="var(--text-secondary)">
                  {p.id === 'memory' ? '过去之当下' : p.id === 'attention' ? '现在之当下' : '未来之当下'}
                </text>
                <text x={p.x} y="170" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
                  {p.latin}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="subtle-surface flex flex-wrap items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm">
        <span className="text-xs text-[var(--text-muted)]">朗诵当下：</span>
        {words.map((w, i) => (
          <span
            key={w}
            className="rounded px-2 py-0.5 text-sm transition"
            style={{
              backgroundColor: i === poemStep ? 'color-mix(in srgb, var(--accent-gold) 22%, transparent)' : 'transparent',
              color: i < poemStep ? 'var(--accent-ultramarine)' : i === poemStep ? 'var(--accent-gold)' : 'var(--accent-terracotta)',
              fontWeight: i === poemStep ? 700 : 400,
              opacity: i === poemStep ? 1 : 0.78,
            }}
          >
            {w}
            <span className="ml-1 text-[10px]">
              ({i < poemStep ? '记忆' : i === poemStep ? '此刻' : '期待'})
            </span>
          </span>
        ))}
      </div>

      <div
        className="rounded-xl border p-4 text-sm leading-relaxed"
        style={{
          backgroundColor: `color-mix(in srgb, ${current.color} 10%, var(--bg-surface))`,
          borderColor: `color-mix(in srgb, ${current.color} 32%, transparent)`,
        }}
      >
        <div className="font-serif-editorial text-base font-semibold" style={{ color: current.color }}>
          {current.label} · {current.latin}
        </div>
        <p className="mt-1 text-[var(--text-primary)]">{current.desc.replace(/\*\*/g, '')}</p>
      </div>
    </div>
  );
};
