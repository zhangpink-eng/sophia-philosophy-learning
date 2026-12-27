import React, { useState } from 'react';

const CASES = [
  {
    id: 'logic',
    name: '逻辑学：存在 · 无 · 变易',
    steps: [
      { stage: '正题 (Thesis)', title: '纯存在 (Sein)', desc: '没有任何具体规定的“纯存在”，空洞到与什么都没有几乎完全一样。' },
      { stage: '反题 (Antithesis)', title: '纯无 (Nichts)', desc: '“纯存在”在思考自身的极致时，不可避免地滑入它的对立面——“纯无”。' },
      { stage: '合题 (Aufhebung)', title: '变易 (Werden)', desc: '存在与无既非死敌也非同一，而是统一于动态生成的“变易”之中（花开与凋零的流转）！' },
    ],
  },
  {
    id: 'master-slave',
    name: '精神现象学：主奴辩证法',
    steps: [
      { stage: '正题 (Thesis)', title: '争夺承认，主人胜出', desc: '两个自我意识搏斗，一方不怕死成为主人，另一方屈服沦为奴隶。' },
      { stage: '反题 (Antithesis)', title: '主人萎缩，奴隶觉醒', desc: '主人沉溺享乐渐失独立能力；奴隶在改造自然的艰苦劳作中锤炼出技艺与真我。' },
      { stage: '合题 (Aufhebung)', title: '走向平等的相互承认', desc: '地位彻底反转——真正的自由与尊严只能诞生于平等自由主体之间的彼此承认。' },
    ],
  },
];

export const HegelDialecticDiagram: React.FC = () => {
  const [caseIdx, setCaseIdx] = useState(1);
  const [step, setStep] = useState(0);
  const c = CASES[caseIdx];
  const current = c.steps[step];
  const colors = ['var(--accent-ultramarine)', 'var(--accent-terracotta)', 'var(--accent-gold)'];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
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
              {item.name}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setStep((s) => (s + 2) % 3)}
            className="rounded-md border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs"
          >
            上一步
          </button>
          <button
            type="button"
            onClick={() => setStep((s) => (s + 1) % 3)}
            className="rounded-md border border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_15%,var(--bg-surface))] px-2.5 py-1 text-xs font-medium text-[var(--accent-gold)]"
          >
            扬弃跃迁 →
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 220" className="w-full" role="img" aria-label="黑格尔辩证法螺旋">
          {/* Spiral arrows */}
          <path d="M 210 156 Q 380 205 550 156" fill="none" stroke="var(--accent-terracotta)" strokeWidth="2" strokeDasharray="5 4" opacity={step >= 1 ? 1 : 0.35} />
          <path d="M 550 124 Q 515 70 465 62" fill="none" stroke="var(--accent-gold)" strokeWidth="2.2" opacity={step >= 2 ? 1 : 0.3} />
          <path d="M 210 124 Q 245 70 295 62" fill="none" stroke="var(--accent-gold)" strokeWidth="2.2" opacity={step >= 2 ? 1 : 0.3} />

          {/* Thesis */}
          <g onClick={() => setStep(0)} className="cursor-pointer">
            <rect
              x="60"
              y="124"
              width="210"
              height="68"
              rx="12"
              fill={step === 0 ? 'color-mix(in srgb, var(--accent-ultramarine) 18%, var(--bg-surface))' : 'var(--bg-surface)'}
              stroke="var(--accent-ultramarine)"
              strokeWidth={step === 0 ? 2.5 : 1.3}
            />
            <text x="165" y="148" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--accent-ultramarine)">
              1. 正题 · THESIS
            </text>
            <text x="165" y="172" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text-primary)">
              {c.steps[0].title}
            </text>
          </g>

          {/* Antithesis */}
          <g onClick={() => setStep(1)} className="cursor-pointer">
            <rect
              x="490"
              y="124"
              width="210"
              height="68"
              rx="12"
              fill={step === 1 ? 'color-mix(in srgb, var(--accent-terracotta) 18%, var(--bg-surface))' : 'var(--bg-surface)'}
              stroke="var(--accent-terracotta)"
              strokeWidth={step === 1 ? 2.5 : 1.3}
            />
            <text x="595" y="148" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--accent-terracotta)">
              2. 反题 · ANTITHESIS
            </text>
            <text x="595" y="172" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text-primary)">
              {c.steps[1].title}
            </text>
          </g>

          {/* Synthesis */}
          <g onClick={() => setStep(2)} className="cursor-pointer">
            <rect
              x="255"
              y="22"
              width="250"
              height="74"
              rx="14"
              fill={step === 2 ? 'color-mix(in srgb, var(--accent-gold) 22%, var(--bg-surface))' : 'var(--bg-surface)'}
              stroke="var(--accent-gold)"
              strokeWidth={step === 2 ? 2.6 : 1.4}
            />
            <text x="380" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-gold)">
              3. 合题扬弃 · AUFHEBUNG (保留 · 取消 · 提升)
            </text>
            <text x="380" y="74" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--text-primary)">
              {c.steps[2].title}
            </text>
          </g>
        </svg>
      </div>

      <div
        className="rounded-xl border p-4 text-sm leading-relaxed"
        style={{
          backgroundColor: `color-mix(in srgb, ${colors[step]} 11%, var(--bg-surface))`,
          borderColor: `color-mix(in srgb, ${colors[step]} 35%, transparent)`,
        }}
      >
        <div className="font-serif-editorial text-base font-semibold" style={{ color: colors[step] }}>
          {current.stage}：{current.title}
        </div>
        <p className="mt-1 text-[var(--text-primary)]">{current.desc}</p>
      </div>
    </div>
  );
};
