import React, { useState } from 'react';

const STAGES = [
  {
    id: 'noumenon',
    label: '物自体 (Ding an sich)',
    color: 'var(--text-muted)',
    desc: '未经人类认知眼镜过滤的世界原貌。康德断言：我们必须思考它的存在，但人类理性**永远无法直接认识它**。',
  },
  {
    id: 'sensibility',
    label: '感性 · 时空直观形式',
    color: 'var(--accent-ochre)',
    desc: '杂乱无章的原始感觉素材（颜色、声音、冷暖）进入心灵，立刻被先天模具**时间与空间**排布定位。',
  },
  {
    id: 'understanding',
    label: '知性 · 十二范畴加工',
    color: 'var(--accent-ultramarine)',
    desc: '再经由**因果性、实体性、必然性、统一性**等先天概念模具整合，散乱印象这才被锻造成可理解的判断！',
  },
  {
    id: 'phenomenon',
    label: '现象界知识（科学对象）',
    color: 'var(--accent-sage)',
    desc: '经过双层先验滤镜输出的经验对象——这正是牛顿物理学拥有普遍必然性的领地。**人为自然立法！**',
  },
];

const CATEGORIES = ['因果律 (A → B)', '实体与偶性', '单一与多数', '必然与偶然'];

export const KantEpistemologyDiagram: React.FC = () => {
  const [active, setActive] = useState('understanding');
  const [catIdx, setCatIdx] = useState(0);
  const current = STAGES.find((s) => s.id === active) ?? STAGES[2];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-[var(--text-secondary)]">
          哥白尼式革命：点击认识流水线的四个环节，并切换知性加工范畴
        </span>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c, i) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setActive('understanding');
                setCatIdx(i);
              }}
              className="rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition"
              style={{
                backgroundColor:
                  catIdx === i && active === 'understanding'
                    ? 'var(--accent-ultramarine)'
                    : 'var(--bg-surface)',
                borderColor:
                  catIdx === i && active === 'understanding'
                    ? 'var(--accent-ultramarine)'
                    : 'var(--border-color)',
                color:
                  catIdx === i && active === 'understanding'
                    ? '#ffffff'
                    : 'var(--text-secondary)',
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 200" className="w-full" role="img" aria-label="康德先验认识论加工厂">
          {/* Boundary curtain */}
          <line x1="176" y1="16" x2="176" y2="184" stroke="var(--accent-terracotta)" strokeWidth="2.2" strokeDasharray="6 4" />
          <text x="176" y="194" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--accent-terracotta)">
            认识论边界（不可逾越）
          </text>

          {/* Box 1: Noumenon */}
          <g onClick={() => setActive('noumenon')} className="cursor-pointer">
            <rect
              x="20"
              y="44"
              width="136"
              height="108"
              rx="12"
              fill={active === 'noumenon' ? 'color-mix(in srgb, var(--text-muted) 16%, var(--bg-surface))' : 'var(--bg-surface)'}
              stroke="var(--text-muted)"
              strokeWidth={active === 'noumenon' ? 2.4 : 1.4}
              strokeDasharray="4 3"
            />
            <text x="88" y="84" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">
              物自体
            </text>
            <text x="88" y="104" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
              Ding an sich
            </text>
            <text x="88" y="128" textAnchor="middle" fontSize="10" fill="var(--accent-terracotta)">
              (不可直接认识)
            </text>
          </g>

          {/* Box 2: Sensibility */}
          <g onClick={() => setActive('sensibility')} className="cursor-pointer">
            <line x1="158" y1="98" x2="196" y2="98" stroke="var(--border-strong)" strokeWidth="2" />
            <rect
              x="198"
              y="44"
              width="154"
              height="108"
              rx="12"
              fill={active === 'sensibility' ? 'color-mix(in srgb, var(--accent-ochre) 16%, var(--bg-surface))' : 'var(--bg-surface)'}
              stroke="var(--accent-ochre)"
              strokeWidth={active === 'sensibility' ? 2.4 : 1.4}
            />
            <text x="275" y="78" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--accent-ochre)">
              滤镜一 · 感性
            </text>
            <text x="275" y="100" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text-primary)">
              时空直观形式
            </text>
            <text x="275" y="124" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
              空间 (并列) · 时间 (先后)
            </text>
          </g>

          {/* Box 3: Understanding */}
          <g onClick={() => setActive('understanding')} className="cursor-pointer">
            <line x1="354" y1="98" x2="380" y2="98" stroke="var(--accent-ultramarine)" strokeWidth="2" />
            <rect
              x="382"
              y="44"
              width="174"
              height="108"
              rx="12"
              fill={active === 'understanding' ? 'color-mix(in srgb, var(--accent-ultramarine) 16%, var(--bg-surface))' : 'var(--bg-surface)'}
              stroke="var(--accent-ultramarine)"
              strokeWidth={active === 'understanding' ? 2.4 : 1.4}
            />
            <text x="469" y="78" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--accent-ultramarine)">
              滤镜二 · 知性
            </text>
            <text x="469" y="100" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text-primary)">
              先验十二范畴
            </text>
            <text x="469" y="124" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--accent-ultramarine)">
              当前模具：{CATEGORIES[catIdx]}
            </text>
          </g>

          {/* Box 4: Phenomenon */}
          <g onClick={() => setActive('phenomenon')} className="cursor-pointer">
            <line x1="558" y1="98" x2="584" y2="98" stroke="var(--accent-sage)" strokeWidth="2" />
            <rect
              x="586"
              y="44"
              width="154"
              height="108"
              rx="12"
              fill={active === 'phenomenon' ? 'color-mix(in srgb, var(--accent-sage) 18%, var(--bg-surface))' : 'var(--bg-surface)'}
              stroke="var(--accent-sage)"
              strokeWidth={active === 'phenomenon' ? 2.4 : 1.4}
            />
            <text x="663" y="80" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--accent-sage)">
              输出 · 科学领域
            </text>
            <text x="663" y="102" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--text-primary)">
              现象界知识
            </text>
            <text x="663" y="126" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
              先天综合判断成立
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
          {current.label}
        </div>
        <p className="mt-1 text-[var(--text-primary)]">{current.desc.replace(/\*\*/g, '')}</p>
      </div>
    </div>
  );
};
