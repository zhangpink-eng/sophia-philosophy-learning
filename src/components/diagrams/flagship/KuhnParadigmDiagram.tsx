import React, { useState } from 'react';

const CASES = [
  {
    id: 'astronomy',
    name: '地心说 → 日心说',
    steps: [
      { title: '常规科学', detail: '天文学家在托勒密“地球居中心”范式里不断添加本轮、均轮来精确计算行星轨道。' },
      { title: '异常累积', detail: '火星逆行、历法偏移与越来越多的修补补丁让预测变得臃肿不堪。' },
      { title: '范式危机', detail: '学者们开始怀疑根基本身出了问题，但旧权威仍拼命捍卫教科书体系。' },
      { title: '科学革命（范式转移）', detail: '哥白尼、开普勒与伽利略将太阳置于中心，“地球”从宇宙核心瞬间重新定义为普通行星（不可通约性）！' },
    ],
  },
  {
    id: 'physics',
    name: '牛顿力学 → 相对论',
    steps: [
      { title: '常规科学', detail: '两百年间物理学家在“绝对时空 + 万有引力”范式内成功预测了海王星与工业革命机械。' },
      { title: '异常累积', detail: '水星近日点进动误差与迈克尔逊-莫雷以太漂移零结果无法被平滑解释。' },
      { title: '范式危机', detail: '开尔文勋爵口中“物理学晴空上的两朵乌云”愈演愈烈，旧概念面临撕裂。' },
      { title: '科学革命（范式转移）', detail: '爱因斯坦重构“质量、时间与空间”本身的定义，时空不再是死板空盒子而是弯曲织网！' },
    ],
  },
];

const COLORS = [
  'var(--accent-ultramarine)',
  'var(--accent-ochre)',
  'var(--accent-terracotta)',
  'var(--accent-gold)',
];

export const KuhnParadigmDiagram: React.FC = () => {
  const [caseIdx, setCaseIdx] = useState(0);
  const [step, setStep] = useState(0);
  const c = CASES[caseIdx];
  const current = c.steps[step];

  const coords = [
    { x: 185, y: 58 },
    { x: 575, y: 58 },
    { x: 575, y: 158 },
    { x: 185, y: 158 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          {CASES.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCaseIdx(i);
                setStep(0);
              }}
              className="rounded-full border px-3 py-1 text-xs font-medium transition"
              style={{
                backgroundColor: caseIdx === i ? 'color-mix(in srgb, var(--accent-gold) 16%, var(--bg-surface))' : 'var(--bg-surface)',
                borderColor: caseIdx === i ? 'var(--accent-gold)' : 'var(--border-color)',
                color: caseIdx === i ? 'var(--accent-gold)' : 'var(--text-secondary)',
              }}
            >
              案例：{item.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % 4)}
          className="rounded-lg bg-[var(--accent-gold)] px-3 py-1 text-xs font-medium text-white transition hover:opacity-90"
        >
          推进到下一阶段 →
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 218" className="w-full" role="img" aria-label="库恩科学革命范式转移循环">
          {/* Cycle lines */}
          <line x1="295" y1="58" x2="465" y2="58" stroke={step >= 1 ? 'var(--accent-ochre)' : 'var(--border-strong)'} strokeWidth="2.2" />
          <line x1="575" y1="90" x2="575" y2="126" stroke={step >= 2 ? 'var(--accent-terracotta)' : 'var(--border-strong)'} strokeWidth="2.2" />
          <line x1="465" y1="158" x2="295" y2="158" stroke={step >= 3 ? 'var(--accent-gold)' : 'var(--border-strong)'} strokeWidth="2.2" />
          <line x1="185" y1="126" x2="185" y2="90" stroke="var(--accent-ultramarine)" strokeWidth="2" strokeDasharray="5 4" />

          <text x="380" y="112" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--text-muted)">
            {c.name}
          </text>
          <text x="380" y="129" textAnchor="middle" fontSize="9.5" fill="var(--accent-gold)">
            新旧范式间存在“不可通约性”
          </text>

          {c.steps.map((st, idx) => {
            const pt = coords[idx];
            const color = COLORS[idx];
            const active = step === idx;
            return (
              <g key={st.title} onClick={() => setStep(idx)} className="cursor-pointer">
                <rect
                  x={pt.x - 110}
                  y={pt.y - 32}
                  width="220"
                  height="64"
                  rx="12"
                  fill={active ? `color-mix(in srgb, ${color} 18%, var(--bg-surface))` : 'var(--bg-surface)'}
                  stroke={active ? color : 'var(--border-strong)'}
                  strokeWidth={active ? 2.5 : 1.3}
                />
                <text x={pt.x} y={pt.y - 7} textAnchor="middle" fontSize="10" fontWeight="600" fill={color}>
                  PHASE 0{idx + 1}
                </text>
                <text x={pt.x} y={pt.y + 16} textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text-primary)">
                  {st.title}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div
        className="rounded-xl border p-4 text-sm leading-relaxed"
        style={{
          backgroundColor: `color-mix(in srgb, ${COLORS[step]} 10%, var(--bg-surface))`,
          borderColor: `color-mix(in srgb, ${COLORS[step]} 35%, transparent)`,
        }}
      >
        <div className="font-serif-editorial text-base font-semibold" style={{ color: COLORS[step] }}>
          第 {step + 1} 阶段：{current.title}（{c.name}）
        </div>
        <p className="mt-1 text-[var(--text-primary)]">{current.detail}</p>
      </div>
    </div>
  );
};
