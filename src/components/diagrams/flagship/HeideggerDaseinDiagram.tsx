import React, { useState } from 'react';

export const HeideggerDaseinDiagram: React.FC = () => {
  const [broken, setBroken] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-[var(--text-secondary)]">
          点击切换铁锤状态，亲身体验海德格尔如何击碎笛卡尔式“主客二分”
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setBroken(false)}
            className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
            style={{
              backgroundColor: !broken ? 'color-mix(in srgb, var(--accent-sage) 16%, var(--bg-surface))' : 'var(--bg-surface)',
              borderColor: !broken ? 'var(--accent-sage)' : 'var(--border-color)',
              color: !broken ? 'var(--accent-sage)' : 'var(--text-secondary)',
            }}
          >
            上手状态 (Zuhandenheit)
          </button>
          <button
            type="button"
            onClick={() => setBroken(true)}
            className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
            style={{
              backgroundColor: broken ? 'color-mix(in srgb, var(--accent-terracotta) 16%, var(--bg-surface))' : 'var(--bg-surface)',
              borderColor: broken ? 'var(--accent-terracotta)' : 'var(--border-color)',
              color: broken ? 'var(--accent-terracotta)' : 'var(--text-secondary)',
            }}
          >
            锤柄断裂 → 在手状态 (Vorhandenheit)
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 205" className="w-full" role="img" aria-label="海德格尔此在上手状态与在手状态图">
          {/* Workshop holistic web */}
          <rect
            x="24"
            y="18"
            width="712"
            height="168"
            rx="16"
            fill={broken ? 'color-mix(in srgb, var(--accent-terracotta) 6%, var(--bg-surface))' : 'color-mix(in srgb, var(--accent-sage) 8%, var(--bg-surface))'}
            stroke={broken ? 'var(--accent-terracotta)' : 'var(--accent-sage)'}
            strokeWidth="1.6"
            strokeDasharray={broken ? '6 4' : undefined}
          />
          <text
            x="380"
            y="42"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill={broken ? 'var(--accent-terracotta)' : 'var(--accent-sage)'}
          >
            {broken
              ? '断裂瞬间：意义网络撕裂，冷冰冰的“主—客体”分离显现！'
              : '日常在世存在：此在（木匠）与工具网络融为一体'}
          </text>

          {/* Dasein node */}
          <circle cx="150" cy="112" r="38" fill="color-mix(in srgb, var(--accent-ultramarine) 16%, var(--bg-surface))" stroke="var(--accent-ultramarine)" strokeWidth="2" />
          <text x="150" y="109" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-ultramarine)">
            此在
          </text>
          <text x="150" y="126" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
            Dasein
          </text>

          {/* Connection */}
          <line
            x1="188"
            y1="112"
            x2="332"
            y2="112"
            stroke={broken ? 'var(--accent-terracotta)' : 'var(--accent-sage)'}
            strokeWidth={broken ? 1.5 : 3.2}
            strokeDasharray={broken ? '4 6' : undefined}
          />
          <text x="260" y="100" textAnchor="middle" fontSize="10" fill={broken ? 'var(--accent-terracotta)' : 'var(--accent-sage)'}>
            {broken ? '“凝视”对象' : '无声融汇使用'}
          </text>

          {/* Hammer graphic */}
          <g
            style={{
              transform: broken ? 'rotate(18deg) translateY(8px)' : 'rotate(-6deg)',
              transformOrigin: '380px 116px',
              transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <rect x="368" y="88" width="16" height="68" rx="4" fill="var(--accent-ochre)" />
            <rect x="342" y="74" width="68" height="24" rx="5" fill={broken ? 'var(--accent-terracotta)' : 'var(--text-primary)'} />
          </g>
          {broken && (
            <text x="380" y="170" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--accent-terracotta)">
              “木头 + 铁块，重 500g，坏了！”
            </text>
          )}

          {/* World context network */}
          <line
            x1="428"
            y1="112"
            x2="538"
            y2="82"
            stroke="var(--border-strong)"
            strokeWidth="1.6"
            opacity={broken ? 0.35 : 0.9}
          />
          <line
            x1="428"
            y1="112"
            x2="538"
            y2="142"
            stroke="var(--border-strong)"
            strokeWidth="1.6"
            opacity={broken ? 0.35 : 0.9}
          />
          <rect x="540" y="64" width="150" height="36" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" opacity={broken ? 0.4 : 1} />
          <text x="615" y="86" textAnchor="middle" fontSize="11" fill="var(--text-primary)" opacity={broken ? 0.5 : 1}>
            钉子 · 木板 · 屋顶
          </text>
          <rect x="540" y="124" width="150" height="36" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" opacity={broken ? 0.4 : 1} />
          <text x="615" y="146" textAnchor="middle" fontSize="11" fill="var(--text-primary)" opacity={broken ? 0.5 : 1}>
            遮风避雨 · 家 · 牵挂
          </text>
        </svg>
      </div>

      <div
        className="rounded-xl border p-4 text-sm leading-relaxed"
        style={{
          backgroundColor: broken
            ? 'color-mix(in srgb, var(--accent-terracotta) 10%, var(--bg-surface))'
            : 'color-mix(in srgb, var(--accent-sage) 10%, var(--bg-surface))',
          borderColor: broken
            ? 'color-mix(in srgb, var(--accent-terracotta) 35%, transparent)'
            : 'color-mix(in srgb, var(--accent-sage) 35%, transparent)',
        }}
      >
        {!broken ? (
          <p>
            <strong className="text-[var(--accent-sage)]">上手状态（Zuhandenheit）：</strong>
            当你全神贯注钉钉子时，你根本没有把铁锤当成“客体”去测量重量；工具与你的身体和整个“为了遮风避雨”的世界意义网无缝融为一体——这才是人类存在最原初的状态！
          </p>
        ) : (
          <p>
            <strong className="text-[var(--accent-terracotta)]">在手状态（Vorhandenheit）：</strong>
            直到锤柄咔嚓断掉，流畅的使用被迫中断，它才跳出来变成一块冷冰冰、摆在眼前的“物理对象”。传统哲学误把这个<strong>次生的故障时刻</strong>当成了世界本质！
          </p>
        )}
      </div>
    </div>
  );
};
