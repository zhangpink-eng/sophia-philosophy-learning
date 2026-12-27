import React, { useState } from 'react';

type CauseKey = 'material' | 'formal' | 'efficient' | 'final';

const CASES = [
  {
    id: 'statue',
    label: '青铜雕像',
    causes: {
      material: { title: '质料因 (Material)', value: '青铜', desc: '雕像是由什么材料做成的？——一块未经塑造却蕴含潜能的青铜。' },
      formal: { title: '形式因 (Formal)', value: '阿波罗之姿', desc: '是什么结构与蓝图让它成其为“阿波罗雕像”而非一口青铜锅？' },
      efficient: { title: '动力因 (Efficient)', value: '雕塑家与凿锤', desc: '是谁挥动工具、注入外部推动力，使青铜从粗糙变为成形？' },
      final: { title: '目的因 (Final / Telos)', value: '审美与神殿献祭', desc: '造出它的终极目标与功能是为了什么？' },
    },
  },
  {
    id: 'oak',
    label: '橡子 → 橡树',
    causes: {
      material: { title: '质料因 (Material)', value: '水分、碳元素与细胞', desc: '组成树干与叶片的物质基础。' },
      formal: { title: '形式因 (Formal)', value: '橡树的基因蓝图与结构', desc: '决定它长成橡树而不是柳树的内在生命组织形式。' },
      efficient: { title: '动力因 (Efficient)', value: '生长发育的自然机制', desc: '生物内在的生长动力（与人造物不同，自然物动力因往往在内部）。' },
      final: { title: '目的因 (Final / Telos)', value: '成熟繁衍成参天橡树', desc: '橡子之所以存在，内在潜能正是为了实现为一棵完满橡树！' },
    },
  },
  {
    id: 'house',
    label: '雅典石屋',
    causes: {
      material: { title: '质料因 (Material)', value: '石材、木材与灰泥', desc: '若没有建筑材料，蓝图永远无法落地。' },
      formal: { title: '形式因 (Formal)', value: '建筑设计图', desc: '梁柱比例、门窗布局与空间结构。' },
      efficient: { title: '动力因 (Efficient)', value: '建筑师与石匠', desc: '把设计变成实体的施工力量。' },
      final: { title: '目的因 (Final / Telos)', value: '遮风避雨、安居生活', desc: '正因人类需要庇护所，才引发上述全部准备。' },
    },
  },
];

const CAUSE_COLORS: Record<CauseKey, string> = {
  material: 'var(--accent-ochre)',
  formal: 'var(--accent-ultramarine)',
  efficient: 'var(--accent-terracotta)',
  final: 'var(--accent-sage)',
};

export const AristotleFourCausesDiagram: React.FC = () => {
  const [caseId, setCaseId] = useState(CASES[0].id);
  const [active, setActive] = useState<CauseKey>('formal');
  const [actualization, setActualization] = useState(72);

  const currentCase = CASES.find((c) => c.id === caseId) ?? CASES[0];
  const currentCause = currentCase.causes[active];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCaseId(c.id)}
              className="rounded-full border px-3 py-1 text-xs font-medium transition"
              style={{
                backgroundColor: caseId === c.id ? 'color-mix(in srgb, var(--accent-gold) 16%, var(--bg-surface))' : 'var(--bg-surface)',
                borderColor: caseId === c.id ? 'var(--accent-gold)' : 'var(--border-color)',
                color: caseId === c.id ? 'var(--accent-gold)' : 'var(--text-secondary)',
              }}
            >
              案例：{c.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-[var(--text-muted)]">点击四个维度分别拆解</span>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 220" className="w-full" role="img" aria-label="亚里士多德四因说图解">
          {/* Center object */}
          <circle
            cx="380"
            cy="110"
            r={44 + (actualization / 100) * 14}
            fill="color-mix(in srgb, var(--accent-gold) 16%, var(--bg-surface))"
            stroke="var(--accent-gold)"
            strokeWidth="2.2"
          />
          <text x="380" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-primary)">
            {currentCase.label}
          </text>
          <text x="380" y="126" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
            现实化 {actualization}%
          </text>

          {(
            [
              { key: 'material' as CauseKey, x: 130, y: 58 },
              { key: 'formal' as CauseKey, x: 630, y: 58 },
              { key: 'efficient' as CauseKey, x: 130, y: 162 },
              { key: 'final' as CauseKey, x: 630, y: 162 },
            ]
          ).map((item) => {
            const c = currentCase.causes[item.key];
            const color = CAUSE_COLORS[item.key];
            const isSel = active === item.key;
            return (
              <g key={item.key} onClick={() => setActive(item.key)} className="cursor-pointer">
                <line
                  x1={item.x < 380 ? item.x + 88 : item.x - 88}
                  y1={item.y}
                  x2={item.x < 380 ? 330 : 430}
                  y2={110}
                  stroke={isSel ? color : 'var(--border-strong)'}
                  strokeWidth={isSel ? 2.6 : 1.4}
                  strokeDasharray={isSel ? undefined : '4 4'}
                />
                <rect
                  x={item.x - 90}
                  y={item.y - 32}
                  width="180"
                  height="64"
                  rx="10"
                  fill={isSel ? `color-mix(in srgb, ${color} 15%, var(--bg-surface))` : 'var(--bg-surface)'}
                  stroke={isSel ? color : 'var(--border-strong)'}
                  strokeWidth={isSel ? 2.2 : 1.2}
                />
                <text x={item.x} y={item.y - 7} textAnchor="middle" fontSize="11" fontWeight="600" fill={color}>
                  {c.title}
                </text>
                <text x={item.x} y={item.y + 16} textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--text-primary)">
                  {c.value}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center gap-3 text-xs">
        <span className="text-[var(--text-secondary)]">潜能 (Dynamis)</span>
        <input
          type="range"
          min={10}
          max={100}
          value={actualization}
          onChange={(e) => setActualization(Number(e.target.value))}
          className="h-2 flex-1 accent-[var(--accent-sage)]"
          aria-label="潜能到现实化进度"
        />
        <span className="text-[var(--accent-sage)] font-medium">现实 (Energeia)</span>
      </div>

      <div
        className="rounded-xl border p-4 text-sm leading-relaxed"
        style={{
          backgroundColor: `color-mix(in srgb, ${CAUSE_COLORS[active]} 10%, var(--bg-surface))`,
          borderColor: `color-mix(in srgb, ${CAUSE_COLORS[active]} 35%, transparent)`,
        }}
      >
        <div className="font-serif-editorial text-base font-semibold" style={{ color: CAUSE_COLORS[active] }}>
          {currentCause.title}：{currentCause.value}
        </div>
        <p className="mt-1 text-[var(--text-primary)]">{currentCause.desc}</p>
      </div>
    </div>
  );
};
