import React, { useState } from 'react';

const MODES = [
  {
    id: 'human',
    label: '一个活生生的人（如你）',
    thought: '渴望理解、思考、爱与恐惧的意识活动',
    extension: '由肌肉、神经与血液构成且占据空间的身体',
    note: '斯宾诺莎断言：你不是“灵魂住在机器里”。你的一个念头与你的大脑神经电活动，是**同一件事**在思维与广延两面镜子中的同步映照！',
  },
  {
    id: 'circle',
    label: '几何中的“圆”',
    thought: '脑海中清晰定义的“到中心等距的点集”概念',
    extension: '在黑板或纸上画出来的物理环形粉笔线条',
    note: '概念秩序与物理秩序完全平行，正如“观念的次序和联系与事物的次序和联系是相同的”。',
  },
  {
    id: 'stone',
    label: '空中飞行的石头',
    thought: '（若被赋予意识）以为“是我在自由决定往前飞”',
    extension: '受初速度、重力与空气阻力唯一决定的抛物线轨迹',
    note: '这是斯宾诺莎对人类自由意志幻觉最辛辣的讽刺：我们往往只看见自己的欲望，却看不见推动欲望的因果长链。',
  },
];

export const SpinozaSubstanceDiagram: React.FC = () => {
  const [modeIdx, setModeIdx] = useState(0);
  const mode = MODES[modeIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {MODES.map((m, idx) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setModeIdx(idx)}
            className="rounded-full border px-3 py-1 text-xs font-medium transition"
            style={{
              backgroundColor: modeIdx === idx ? 'color-mix(in srgb, var(--accent-ultramarine) 15%, var(--bg-surface))' : 'var(--bg-surface)',
              borderColor: modeIdx === idx ? 'var(--accent-ultramarine)' : 'var(--border-color)',
              color: modeIdx === idx ? 'var(--accent-ultramarine)' : 'var(--text-secondary)',
            }}
          >
            映射样式：{m.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 230" className="w-full" role="img" aria-label="斯宾诺莎实体属性样式同心图">
          {/* Unique Infinite Substance */}
          <rect
            x="24"
            y="14"
            width="712"
            height="202"
            rx="18"
            fill="color-mix(in srgb, var(--accent-gold) 8%, var(--bg-surface))"
            stroke="var(--accent-gold)"
            strokeWidth="2.2"
          />
          <text x="380" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent-gold)">
            唯一无限实体 · DEUS SIVE NATURA（神，即自然）
          </text>
          <text x="380" y="54" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
            拥有无穷多种属性；人类理性可理解其中两种并列属性：
          </text>

          {/* Left Attribute: Thought */}
          <rect
            x="56"
            y="72"
            width="284"
            height="124"
            rx="12"
            fill="color-mix(in srgb, var(--accent-ultramarine) 11%, var(--bg-surface))"
            stroke="var(--accent-ultramarine)"
            strokeWidth="1.8"
          />
          <text x="198" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-ultramarine)">
            思维属性 (Thought · 心灵侧)
          </text>
          <foreignObject x="72" y="106" width="252" height="74">
            <div style={{ fontSize: '12px', lineHeight: '1.5', color: 'var(--text-primary)', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              {mode.thought}
            </div>
          </foreignObject>

          {/* Parallelism bridge */}
          <g>
            <line x1="344" y1="126" x2="416" y2="126" stroke="var(--accent-gold)" strokeWidth="2.2" />
            <line x1="344" y1="142" x2="416" y2="142" stroke="var(--accent-gold)" strokeWidth="2.2" />
            <text x="380" y="116" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--accent-gold)">
              同一秩序
            </text>
            <text x="380" y="160" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
              身心平行
            </text>
          </g>

          {/* Right Attribute: Extension */}
          <rect
            x="420"
            y="72"
            width="284"
            height="124"
            rx="12"
            fill="color-mix(in srgb, var(--accent-sage) 12%, var(--bg-surface))"
            stroke="var(--accent-sage)"
            strokeWidth="1.8"
          />
          <text x="562" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-sage)">
            广延属性 (Extension · 物质侧)
          </text>
          <foreignObject x="436" y="106" width="252" height="74">
            <div style={{ fontSize: '12px', lineHeight: '1.5', color: 'var(--text-primary)', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              {mode.extension}
            </div>
          </foreignObject>
        </svg>
      </div>

      <div className="subtle-surface rounded-xl p-4 text-sm leading-relaxed text-[var(--text-primary)]">
        <strong className="text-[var(--accent-gold)]">样式（Mode）映射解读 · {mode.label}：</strong>
        {mode.note.replace(/\*\*/g, '')}
      </div>
    </div>
  );
};
