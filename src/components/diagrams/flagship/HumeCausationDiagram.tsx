import React, { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

export const HumeCausationDiagram: React.FC = () => {
  const [lens, setLens] = useState<'sense' | 'habit'>('sense');
  const [phase, setPhase] = useState<'ready' | 'collided'>('ready');
  const [trials, setTrials] = useState(1);

  const launch = () => {
    setPhase('ready');
    setTimeout(() => {
      setPhase('collided');
      setTrials((t) => t + 1);
    }, 60);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setLens('sense')}
            className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
            style={{
              backgroundColor: lens === 'sense' ? 'color-mix(in srgb, var(--accent-ultramarine) 15%, var(--bg-surface))' : 'var(--bg-surface)',
              borderColor: lens === 'sense' ? 'var(--accent-ultramarine)' : 'var(--border-color)',
              color: lens === 'sense' ? 'var(--accent-ultramarine)' : 'var(--text-secondary)',
            }}
          >
            视角一：感官实际所见（恒常联结）
          </button>
          <button
            type="button"
            onClick={() => setLens('habit')}
            className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
            style={{
              backgroundColor: lens === 'habit' ? 'color-mix(in srgb, var(--accent-terracotta) 15%, var(--bg-surface))' : 'var(--bg-surface)',
              borderColor: lens === 'habit' ? 'var(--accent-terracotta)' : 'var(--border-color)',
              color: lens === 'habit' ? 'var(--accent-terracotta)' : 'var(--text-secondary)',
            }}
          >
            视角二：心灵加工脑补（必然因果力）
          </button>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={launch}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-gold)] px-3 py-1.5 text-xs font-medium text-white transition hover:opacity-90"
          >
            <Play className="h-3.5 w-3.5" /> 撞击台球 (第 {trials} 次)
          </button>
          <button
            type="button"
            onClick={() => setPhase('ready')}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 复位
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 185" className="w-full" role="img" aria-label="休谟台球碰撞因果剖析">
          {/* Felt table */}
          <rect
            x="24"
            y="24"
            width="712"
            height="136"
            rx="16"
            fill="color-mix(in srgb, var(--accent-sage) 16%, var(--bg-surface))"
            stroke="var(--accent-sage)"
            strokeWidth="2"
          />
          <line x1="380" y1="34" x2="380" y2="150" stroke="var(--border-strong)" strokeDasharray="4 4" />

          {/* Force vector (ONLY visible in habit lens!) */}
          {lens === 'habit' && phase === 'collided' && (
            <g>
              <line x1="345" y1="92" x2="465" y2="92" stroke="var(--accent-terracotta)" strokeWidth="4" strokeDasharray="8 5" />
              <text x="405" y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent-terracotta)">
                “必然推动力”？（眼睛其实没看见！）
              </text>
            </g>
          )}

          {lens === 'sense' && phase === 'collided' && (
            <text x="380" y="60" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--accent-ultramarine)">
              实见：1. A 先动 → 2. 接触 → 3. B 后动（中间一片空白）
            </text>
          )}

          {/* Ball A */}
          <g
            style={{
              transform: `translateX(${phase === 'collided' ? '230px' : '0px'})`,
              transition: 'transform 420ms cubic-bezier(0.25, 0.9, 0.35, 1)',
            }}
          >
            <circle cx="110" cy="92" r="24" fill="var(--accent-ultramarine)" />
            <text x="110" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">
              A
            </text>
          </g>

          {/* Ball B */}
          <g
            style={{
              transform: `translateX(${phase === 'collided' ? '220px' : '0px'})`,
              transition: 'transform 520ms cubic-bezier(0.2, 0.85, 0.35, 1) 360ms',
            }}
          >
            <circle cx="388" cy="92" r="24" fill="var(--accent-terracotta)" />
            <text x="388" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">
              B
            </text>
          </g>

          <text x="380" y="146" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
            已重复观察 {trials} 次恒常联结（Constant Conjunction） · 信心习惯指数：{Math.min(99, 55 + trials * 8)}%
          </text>
        </svg>
      </div>

      <div
        className="rounded-xl border p-4 text-sm leading-relaxed"
        style={{
          backgroundColor:
            lens === 'sense'
              ? 'color-mix(in srgb, var(--accent-ultramarine) 10%, var(--bg-surface))'
              : 'color-mix(in srgb, var(--accent-terracotta) 10%, var(--bg-surface))',
          borderColor:
            lens === 'sense'
              ? 'color-mix(in srgb, var(--accent-ultramarine) 35%, transparent)'
              : 'color-mix(in srgb, var(--accent-terracotta) 35%, transparent)',
        }}
      >
        {lens === 'sense' ? (
          <p>
            <strong className="text-[var(--accent-ultramarine)]">感官诚实报告：</strong>
            我们绝没有拍到什么“透明的必然推力绳索”。即使碰撞了一万次，我们能严格确认的也只有<strong>时间先后 + 空间相邻 + 恒常联结</strong>。
          </p>
        ) : (
          <p>
            <strong className="text-[var(--accent-terracotta)]">心灵习惯投射：</strong>
            大脑出于生存惯性，自动给相邻画面配上“A <strong>必然</strong>导致 B”的配音。这正是休谟惊醒康德的核心追问：若因果只是习惯，科学定律的必然性从何而来？
          </p>
        )}
      </div>
    </div>
  );
};
