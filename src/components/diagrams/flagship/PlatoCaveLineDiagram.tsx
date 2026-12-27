import React, { useState } from 'react';

const STAGES = [
  {
    id: 0,
    realm: '可见世界 · 意见 (Doxa)',
    greek: 'Εἰκασία (Eikasia)',
    title: '影象与猜测',
    object: '壁上影子、水中倒影、流言与表象',
    caveRole: '被铁链锁住、只盯着洞壁皮影戏的囚徒。',
    desc: '这是认知最底层：连实物都未见到，只把别人投射出的二手画面、舆论热搜或虚荣印象当成全部真相。',
    color: 'var(--text-muted)',
  },
  {
    id: 1,
    realm: '可见世界 · 意见 (Doxa)',
    greek: 'Πίστις (Pistis)',
    title: '信念与感官常识',
    object: '具体的树木、桌椅、动物与人造物',
    caveRole: '挣脱铁链回头，看见制造影子的篝火与木偶。',
    desc: '常识确实比幻影可靠得多，但柏拉图提醒：具体可感之物随时会朽坏、变形，因此感官只能带来可变“意见”，不能带来永恒“知识”。',
    color: 'var(--accent-ochre)',
  },
  {
    id: 2,
    realm: '可知世界 · 知识 (Episteme)',
    greek: 'Διάνοια (Dianoia)',
    title: '理智与数学推理',
    object: '几何图形、数字关系与假设演绎',
    caveRole: '走出洞口，先注视水中与夜空里较柔和的星月倒影。',
    desc: '几何学家虽然画的是粉笔圆，心里思考的却是绝对完美的“圆本身”。这是灵魂从肉眼迈向纯粹理念的关键阶梯。',
    color: 'var(--accent-ultramarine)',
  },
  {
    id: 3,
    realm: '可知世界 · 知识 (Episteme)',
    greek: 'Νόησις (Noesis)',
    title: '辩证法与善之理念',
    object: '永恒理念（美、正义、善本身）',
    caveRole: '最终能够直视洞外万物之源——正午的太阳！',
    desc: '摆脱一切未加检验的假设，通过理性辩证直接洞见“善的理念”。善如太阳，既赋予真理以光芒，也赋予万物以存在。',
    color: 'var(--accent-gold)',
  },
];

export const PlatoCaveLineDiagram: React.FC = () => {
  const [stage, setStage] = useState(3);
  const current = STAGES[stage];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {STAGES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStage(s.id)}
            className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
            style={{
              backgroundColor:
                stage === s.id ? `color-mix(in srgb, ${s.color} 16%, var(--bg-surface))` : 'var(--bg-surface)',
              borderColor: stage === s.id ? s.color : 'var(--border-color)',
              color: stage === s.id ? s.color : 'var(--text-secondary)',
            }}
          >
            {s.id + 1}. {s.title}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 250" className="w-full" role="img" aria-label="柏拉图洞穴寓言与线段喻图解">
          {/* Sky & sun (stage 3) */}
          <rect
            x="420"
            y="16"
            width="320"
            height="148"
            rx="12"
            fill="color-mix(in srgb, var(--accent-gold) 10%, var(--bg-surface))"
            opacity={stage >= 2 ? 1 : 0.35}
          />
          <circle
            cx="660"
            cy="68"
            r={stage === 3 ? 30 : 22}
            fill="var(--accent-gold)"
            opacity={stage === 3 ? 1 : 0.28}
            className="transition-all duration-300"
          />
          {stage === 3 && (
            <g stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" opacity="0.7">
              <line x1="660" y1="24" x2="660" y2="33" />
              <line x1="620" y1="42" x2="628" y2="49" />
              <line x1="612" y1="74" x2="622" y2="74" />
              <line x1="698" y1="42" x2="690" y2="49" />
              <line x1="708" y1="74" x2="698" y2="74" />
            </g>
          )}
          <text x="660" y="114" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--accent-gold)">
            善的理念 (太阳)
          </text>

          {/* Math forms (stage 2) */}
          <g opacity={stage === 2 ? 1 : 0.38} className="transition-opacity duration-300">
            <polygon points="505,112 532,68 559,112" fill="none" stroke="var(--accent-ultramarine)" strokeWidth="2.2" />
            <circle cx="532" cy="98" r="10" fill="none" stroke="var(--accent-ultramarine)" strokeWidth="1.6" />
            <text x="532" y="135" textAnchor="middle" fontSize="11" fill="var(--accent-ultramarine)">
              数学与理智形式
            </text>
          </g>

          {/* Cave dark chamber */}
          <path
            d="M 20 164 L 20 26 Q 20 16 40 16 L 385 16 Q 410 16 410 54 L 410 164 Z"
            fill="color-mix(in srgb, var(--text-primary) 8%, var(--bg-subtle))"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
          />
          <text x="46" y="38" fontSize="11" fontWeight="600" fill="var(--text-secondary)">
            地下洞穴 · 可见世界 (Doxa)
          </text>

          {/* Shadow wall (stage 0) */}
          <rect x="38" y="60" width="10" height="92" rx="3" fill="var(--text-primary)" opacity={stage === 0 ? 0.9 : 0.45} />
          <g opacity={stage === 0 ? 1 : 0.4} className="transition-opacity duration-300">
            <ellipse cx="70" cy="92" rx="16" ry="12" fill="var(--text-muted)" />
            <rect x="58" y="106" width="24" height="22" rx="4" fill="var(--text-muted)" />
            <text x="72" y="150" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
              石壁影象
            </text>
          </g>

          {/* Prisoner & fire (stage 1) */}
          <g opacity={stage === 1 ? 1 : 0.4} className="transition-opacity duration-300">
            <circle cx="190" cy="108" r="10" fill="var(--accent-ochre)" />
            <rect x="180" y="120" width="20" height="26" rx="5" fill="var(--accent-ochre)" />
            <path d="M 305 142 C 292 120, 298 100, 305 84 C 314 100, 320 120, 305 142 Z" fill="var(--accent-terracotta)" />
            <text x="305" y="156" textAnchor="middle" fontSize="10" fill="var(--accent-terracotta)">
              篝火与实物
            </text>
            <line x1="292" y1="102" x2="88" y2="96" stroke="var(--accent-ochre)" strokeDasharray="3 3" opacity="0.65" />
          </g>

          {/* Divided Line bar below */}
          <line x1="40" y1="205" x2="720" y2="205" stroke="var(--border-strong)" strokeWidth="4" strokeLinecap="round" />
          <line x1="380" y1="192" x2="380" y2="218" stroke="var(--text-primary)" strokeWidth="2" />
          {STAGES.map((s, idx) => {
            const x = 40 + idx * 170;
            const active = stage === idx;
            return (
              <g
                key={s.id}
                onClick={() => setStage(idx)}
                className="cursor-pointer"
              >
                <rect
                  x={x + 4}
                  y={194}
                  width={162}
                  height={22}
                  rx="6"
                  fill={active ? s.color : 'transparent'}
                  opacity={active ? 0.9 : 0.2}
                />
                <text
                  x={x + 85}
                  y={236}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight={active ? 700 : 500}
                  fill={active ? s.color : 'var(--text-secondary)'}
                >
                  {s.title}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div
        className="rounded-xl border p-4 text-sm leading-relaxed"
        style={{
          backgroundColor: `color-mix(in srgb, ${current.color} 10%, var(--bg-surface))`,
          borderColor: `color-mix(in srgb, ${current.color} 35%, transparent)`,
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-serif-editorial text-base font-semibold" style={{ color: current.color }}>
            第 {current.id + 1} 阶：{current.title} · {current.greek}
          </div>
          <span className="text-xs text-[var(--text-secondary)]">{current.realm}</span>
        </div>
        <p className="mt-1.5 text-[var(--text-primary)]"><strong>对应对象：</strong>{current.object}</p>
        <p className="mt-1 text-[var(--text-primary)]"><strong>洞穴寓言：</strong>{current.caveRole}</p>
        <p className="mt-1.5 text-[var(--text-secondary)]">{current.desc}</p>
      </div>
    </div>
  );
};
