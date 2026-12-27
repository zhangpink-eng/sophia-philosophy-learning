import React, { useState } from 'react';

const METAMORPHOSES = [
  {
    id: 'camel',
    title: '骆驼',
    motto: '“你应该！” (Du sollst)',
    color: 'var(--accent-ochre)',
    desc: '敬畏并背负历史上最沉重的传统道德、学识与苦难，穿越滚烫的精神沙漠——没有负重训练，精神无法积蓄力量。',
  },
  {
    id: 'lion',
    title: '狮子',
    motto: '“我要！” (Ich will)',
    color: 'var(--accent-terracotta)',
    desc: '在沙漠深处迎战满身鳞片写着“你应该”的巨龙！狮子撕碎一切旧权威，为新价值腾出自由荒野——但狮子本身还无法创造新价值。',
  },
  {
    id: 'child',
    title: '婴儿',
    motto: '“神圣的‘是’！” (Ja-sagen)',
    color: 'var(--accent-gold)',
    desc: '天真、遗忘、全新的开端、一个自转的轮子！毫无怨恨地拥抱生命本身，以游戏般的创造力亲手立下属于自己的意义与风格。',
  },
];

export const NietzscheValuesDiagram: React.FC = () => {
  const [stage, setStage] = useState(2);
  const [flipped, setFlipped] = useState(false);
  const current = METAMORPHOSES[stage];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          {METAMORPHOSES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setStage(idx)}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
              style={{
                backgroundColor: stage === idx ? `color-mix(in srgb, ${m.color} 16%, var(--bg-surface))` : 'var(--bg-surface)',
                borderColor: stage === idx ? m.color : 'var(--border-color)',
                color: stage === idx ? m.color : 'var(--text-secondary)',
              }}
            >
              {idx + 1}. {m.title}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="rounded-full border border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] px-3 py-1 text-xs font-medium text-[var(--accent-gold)] transition hover:opacity-90"
        >
          {flipped ? '切回：奴隶道德翻转' : '点击重估价值天平 ⇄'}
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 215" className="w-full" role="img" aria-label="尼采精神三变与价值重估天平">
          {/* Top: Three metamorphoses */}
          {METAMORPHOSES.map((m, i) => {
            const cx = 140 + i * 240;
            const active = stage === i;
            return (
              <g key={m.id} onClick={() => setStage(i)} className="cursor-pointer">
                {i < 2 && (
                  <line
                    x1={cx + 84}
                    y1="56"
                    x2={cx + 156}
                    y2="56"
                    stroke={i < stage ? 'var(--accent-gold)' : 'var(--border-strong)'}
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                )}
                <rect
                  x={cx - 82}
                  y="20"
                  width="164"
                  height="72"
                  rx="12"
                  fill={active ? `color-mix(in srgb, ${m.color} 18%, var(--bg-surface))` : 'var(--bg-surface)'}
                  stroke={active ? m.color : 'var(--border-color)'}
                  strokeWidth={active ? 2.4 : 1.3}
                />
                <text x={cx} y="48" textAnchor="middle" fontSize="14" fontWeight="700" fill={active ? m.color : 'var(--text-primary)'}>
                  {m.title}
                </text>
                <text x={cx} y="72" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
                  {m.motto}
                </text>
              </g>
            );
          })}

          {/* Bottom: Revaluation balance scale */}
          <text x="380" y="122" textAnchor="middle" fontSize="10.5" letterSpacing="0.06em" fill="var(--text-muted)">
            道德谱系学天平（当前视角：{flipped ? '主人道德 · 高贵生命肯定' : '奴隶道德 · 怨恨翻转价值'}）
          </text>
          <polygon points="380,148 368,188 392,188" fill="var(--border-strong)" />
          <g
            style={{
              transform: `rotate(${flipped ? '-7deg' : '7deg'})`,
              transformOrigin: '380px 150px',
              transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <line x1="170" y1="150" x2="590" y2="150" stroke="var(--accent-gold)" strokeWidth="3" strokeLinecap="round" />
            <rect x="112" y="156" width="176" height="36" rx="8" fill={flipped ? 'color-mix(in srgb, var(--accent-gold) 20%, var(--bg-surface))' : 'var(--bg-surface)'} stroke="var(--accent-gold)" strokeWidth="1.5" />
            <text x="200" y="178" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">
              强健 · 骄傲 · 创造 (高贵)
            </text>
            <rect x="472" y="156" width="176" height="36" rx="8" fill={!flipped ? 'color-mix(in srgb, var(--accent-terracotta) 18%, var(--bg-surface))' : 'var(--bg-surface)'} stroke="var(--accent-terracotta)" strokeWidth="1.5" />
            <text x="560" y="178" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">
              顺从 · 谦卑 · 怜悯 (克制)
            </text>
          </g>
        </svg>
      </div>

      <div
        className="rounded-xl border p-4 text-sm leading-relaxed"
        style={{
          backgroundColor: `color-mix(in srgb, ${current.color} 10%, var(--bg-surface))`,
          borderColor: `color-mix(in srgb, ${current.color} 35%, transparent)`,
        }}
      >
        <div className="font-serif-editorial text-base font-semibold" style={{ color: current.color }}>
          第 {stage + 1} 变：{current.title} — {current.motto}
        </div>
        <p className="mt-1 text-[var(--text-primary)]">{current.desc}</p>
      </div>
    </div>
  );
};
