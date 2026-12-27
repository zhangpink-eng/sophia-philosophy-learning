import React, { useState } from 'react';

const WAYS = [
  {
    id: 'motion',
    name: '第一路 · 运动',
    nodes: ['感官见运动', '动者必被他物推动', '拒斥无穷倒退', '第一推动者 (上帝)'],
    note: '凡正在运动者皆被另一物从潜能推向现实；若无最初不被推动者，一切运动皆不可能发生。',
  },
  {
    id: 'cause',
    name: '第二路 · 动力因',
    nodes: ['现实存在因果链', '一物不能自为原因', '无第一因则无后果', '第一动力因 (上帝)'],
    note: '若抽走系列因果的第一根支柱，中间与末端的所有结果都会同时塌陷。',
  },
  {
    id: 'contingency',
    name: '第三路 · 必然性',
    nodes: ['万物皆可存在或毁灭', '若皆偶然则曾归于无', '无中无法自生有', '自身必然存在者 (上帝)'],
    note: '一切会生灭的偶然存在物，必须最终锚定在一个“不能不存在”的必然基石上。',
  },
  {
    id: 'degree',
    name: '第四路 · 完善等级',
    nodes: ['事物有真善美高低', '等级须参照最高标准', '最高真善美即原因', '至善至真者 (上帝)'],
    note: '就像越靠近火焰越炽热，我们之所以能判断“更善/更真”，是因为存在完善的终极源泉。',
  },
  {
    id: 'design',
    name: '第五路 · 目的性',
    nodes: ['无知自然物有序运转', '箭须由射手瞄准靶心', '宇宙规律指向秩序', '智慧设计者 (上帝)'],
    note: '无意识的自然界持续朝最佳结果运行，如同飞向靶心的箭必有智慧引导者。',
  },
];

export const AquinasFiveWaysDiagram: React.FC = () => {
  const [wayIdx, setWayIdx] = useState(0);
  const [step, setStep] = useState(3);
  const way = WAYS[wayIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {WAYS.map((w, idx) => (
          <button
            key={w.id}
            type="button"
            onClick={() => {
              setWayIdx(idx);
              setStep(3);
            }}
            className="rounded-lg border px-2.5 py-1.5 text-xs font-medium transition"
            style={{
              backgroundColor: wayIdx === idx ? 'color-mix(in srgb, var(--accent-gold) 16%, var(--bg-surface))' : 'var(--bg-surface)',
              borderColor: wayIdx === idx ? 'var(--accent-gold)' : 'var(--border-color)',
              color: wayIdx === idx ? 'var(--accent-gold)' : 'var(--text-secondary)',
            }}
          >
            {w.name}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 155" className="w-full" role="img" aria-label="阿奎那五路论证因果链">
          {way.nodes.map((label, i) => {
            const x = 18 + i * 188;
            const active = i <= step;
            const isLast = i === 3;
            const color = isLast ? 'var(--accent-gold)' : 'var(--accent-ultramarine)';
            return (
              <g key={label} onClick={() => setStep(i)} className="cursor-pointer">
                {i > 0 && (
                  <line
                    x1={x - 26}
                    y1="78"
                    x2={x - 4}
                    y2="78"
                    stroke={active ? color : 'var(--border-strong)'}
                    strokeWidth={active ? 2.4 : 1.4}
                    strokeDasharray={active ? undefined : '4 3'}
                  />
                )}
                <rect
                  x={x}
                  y="36"
                  width="160"
                  height="84"
                  rx="12"
                  fill={active ? `color-mix(in srgb, ${color} ${isLast ? 18 : 11}%, var(--bg-surface))` : 'var(--bg-surface)'}
                  stroke={active ? color : 'var(--border-color)'}
                  strokeWidth={i === step ? 2.5 : 1.4}
                />
                <text x={x + 80} y="60" textAnchor="middle" fontSize="10" fontWeight="600" fill={active ? color : 'var(--text-muted)'}>
                  {isLast ? 'TERMINUS · 终极起点' : `STEP 0${i + 1}`}
                </text>
                <text x={x + 80} y="88" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={active ? 'var(--text-primary)' : 'var(--text-muted)'}>
                  {label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="text-xs text-[var(--text-secondary)]">点击任意骨牌，或步进观察为何无穷倒退被截断：</div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs hover:border-[var(--accent-gold)]"
          >
            上一步
          </button>
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(3, s + 1))}
            className="rounded-md border border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_15%,var(--bg-surface))] px-2.5 py-1 text-xs font-medium text-[var(--accent-gold)]"
          >
            下一步推演
          </button>
        </div>
      </div>

      <div className="subtle-surface rounded-xl p-4 text-sm leading-relaxed text-[var(--text-primary)]">
        <strong className="text-[var(--accent-gold)]">{way.name}：</strong>
        {way.note}
      </div>
    </div>
  );
};
