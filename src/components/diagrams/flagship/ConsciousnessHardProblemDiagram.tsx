import React, { useState } from 'react';

export const ConsciousnessHardProblemDiagram: React.FC = () => {
  const [zombieMode, setZombieMode] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-[var(--text-secondary)]">
          对比“功能机制（简单问题）”与“内在主观感质（困难问题）”
        </span>
        <button
          type="button"
          onClick={() => setZombieMode((z) => !z)}
          className="rounded-full border px-3 py-1 text-xs font-semibold transition"
          style={{
            backgroundColor: zombieMode
              ? 'color-mix(in srgb, var(--accent-plum) 18%, var(--bg-surface))'
              : 'var(--bg-surface)',
            borderColor: zombieMode ? 'var(--accent-plum)' : 'var(--border-strong)',
            color: zombieMode ? 'var(--accent-plum)' : 'var(--text-primary)',
          }}
        >
          {zombieMode ? '已切换：哲学僵尸（外部相同 / 内部漆黑）' : '模拟切换：抽空“感质”变为哲学僵尸'}
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 205" className="w-full" role="img" aria-label="查尔默斯意识困难问题与哲学僵尸">
          {/* Left: Easy problems */}
          <rect
            x="24"
            y="24"
            width="318"
            height="156"
            rx="14"
            fill="color-mix(in srgb, var(--accent-ultramarine) 12%, var(--bg-surface))"
            stroke="var(--accent-ultramarine)"
            strokeWidth="2"
          />
          <text x="183" y="52" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--accent-ultramarine)">
            简单问题（Easy Problems）
          </text>
          <text x="183" y="72" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
            大脑神经科学 & AI 正在攻克的功能机制
          </text>
          {['识别红色波长 700nm', '调用记忆与语言组织', '嘴角微笑并说“真美啊”'].map((t, i) => (
            <g key={t}>
              <rect x="52" y={88 + i * 27} width="262" height="21" rx="6" fill="var(--bg-surface)" stroke="var(--border-color)" />
              <text x="183" y={102 + i * 27} textAnchor="middle" fontSize="10.5" fill="var(--text-primary)">
                ✓ {t}
              </text>
            </g>
          ))}

          {/* Gap indicator */}
          <text x="380" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent-terracotta)">
            ≠
          </text>
          <text x="380" y="116" textAnchor="middle" fontSize="9.5" fill="var(--accent-terracotta)">
            解释鸿沟
          </text>

          {/* Right: Hard problem */}
          <rect
            x="418"
            y="24"
            width="318"
            height="156"
            rx="14"
            fill={zombieMode ? '#181619' : 'color-mix(in srgb, var(--accent-gold) 15%, var(--bg-surface))'}
            stroke={zombieMode ? 'var(--accent-plum)' : 'var(--accent-gold)'}
            strokeWidth="2.2"
            style={{ transition: 'fill 300ms ease' }}
          />
          <text
            x="577"
            y="52"
            textAnchor="middle"
            fontSize="12.5"
            fontWeight="700"
            fill={zombieMode ? '#d9a9cf' : 'var(--accent-gold)'}
          >
            {zombieMode ? '哲学僵尸内部：一片漆黑' : '困难问题（Hard Problem）'}
          </text>
          <circle
            cx="577"
            cy="112"
            r="34"
            fill={zombieMode ? '#09090b' : 'var(--accent-gold)'}
            opacity={zombieMode ? 0.95 : 0.85}
            stroke={zombieMode ? '#6a3d5c' : 'var(--bg-surface)'}
            strokeWidth="2"
          />
          <text
            x="577"
            y="110"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill={zombieMode ? '#8e8474' : '#ffffff'}
          >
            {zombieMode ? '无任何体验' : '感质 Qualia'}
          </text>
          <text
            x="577"
            y="126"
            textAnchor="middle"
            fontSize="9.5"
            fill={zombieMode ? '#6e665a' : '#fff7e6'}
          >
            {zombieMode ? 'Lights off' : '“红之感 · 痛之感”'}
          </text>
          <text
            x="577"
            y="166"
            textAnchor="middle"
            fontSize="10"
            fill={zombieMode ? '#b9ae9c' : 'var(--text-secondary)'}
          >
            {zombieMode
              ? '行为与你 100% 相同，但内部毫无觉知'
              : '为何信息处理不是像左图一样默默无感完成？'}
          </text>
        </svg>
      </div>

      <div className="subtle-surface rounded-xl p-4 text-sm leading-relaxed text-[var(--text-primary)]">
        {zombieMode ? (
          <p>
            <strong className="text-[var(--accent-plum)]">哲学僵尸论证的核心冲击：</strong>
            如果“物理电路 100% 相同但内部一片漆黑”在逻辑上毫无矛盾，那就说明仅靠物理机制与图灵测试，还不足以解释<strong>意识体验光亮究竟从何而来</strong>。
          </p>
        ) : (
          <p>
            <strong className="text-[var(--accent-gold)]">查尔默斯的世纪追问：</strong>
            我们终有一天会造出能完美聊天、写代码、流泪求饶的 AI——但那时，它的内部究竟亮着一盏像你我一样的“感质灯火”，还是只运行着左图冰冷无感的计算？
          </p>
        )}
      </div>
    </div>
  );
};
