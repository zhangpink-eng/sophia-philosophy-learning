import React, { useState } from 'react';

export const HabermasDiscourseDiagram: React.FC = () => {
  const [colonization, setColonization] = useState(32);
  const isHealthy = colonization < 48;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-[var(--text-secondary)]">
          拖动滑块，观察“系统（金钱 / 权力）”如何挤压或释放“生活世界与公共领域”
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setColonization(18)}
            className="rounded-full border border-[var(--accent-sage)] bg-[color-mix(in_srgb,var(--accent-sage)_12%,var(--bg-surface))] px-3 py-1 text-xs font-medium text-[var(--accent-sage)]"
          >
            交往行动主导
          </button>
          <button
            type="button"
            onClick={() => setColonization(82)}
            className="rounded-full border border-[var(--accent-terracotta)] bg-[color-mix(in_srgb,var(--accent-terracotta)_12%,var(--bg-surface))] px-3 py-1 text-xs font-medium text-[var(--accent-terracotta)]"
          >
            系统殖民警示
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 190" className="w-full" role="img" aria-label="哈贝马斯系统与生活世界">
          {/* System box expanding from left */}
          <rect
            x="24"
            y="26"
            width={Math.max(140, (colonization / 100) * 660)}
            height="120"
            rx="14"
            fill="color-mix(in srgb, var(--accent-terracotta) 18%, var(--bg-surface))"
            stroke="var(--accent-terracotta)"
            strokeWidth="2"
            style={{ transition: 'width 200ms ease' }}
          />
          <text x="108" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-terracotta)">
            系统 · 策略行动
          </text>
          <text x="108" y="88" textAnchor="middle" fontSize="10.5" fill="var(--text-primary)">
            金钱 · 权力 · KPI
          </text>
          <text x="108" y="112" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">
            占比 {colonization}%
          </text>

          {/* Lifeworld box remaining on right */}
          <rect
            x={32 + Math.max(140, (colonization / 100) * 660)}
            y="26"
            width={Math.max(120, 704 - Math.max(140, (colonization / 100) * 660))}
            height="120"
            rx="14"
            fill="color-mix(in srgb, var(--accent-ultramarine) 14%, var(--bg-surface))"
            stroke="var(--accent-ultramarine)"
            strokeWidth="2"
            style={{ transition: 'all 200ms ease' }}
          />
          <text
            x={32 + Math.max(140, (colonization / 100) * 660) + Math.max(120, 704 - Math.max(140, (colonization / 100) * 660)) / 2}
            y="64"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="var(--accent-ultramarine)"
          >
            生活世界 · 公共领域
          </text>
          <text
            x={32 + Math.max(140, (colonization / 100) * 660) + Math.max(120, 704 - Math.max(140, (colonization / 100) * 660)) / 2}
            y="90"
            textAnchor="middle"
            fontSize="10.5"
            fill="var(--text-primary)"
          >
            {isHealthy ? '真实性 · 正当性 · 真诚性' : '空间严重压缩！'}
          </text>

          <text x="380" y="174" textAnchor="middle" fontSize="11" fontWeight="600" fill={isHealthy ? 'var(--accent-sage)' : 'var(--accent-terracotta)'}>
            {isHealthy
              ? '✓ “更好论据的无强迫力量”得以呼吸与运转'
              : '⚠ 金钱与权力正在殖民亲情、教育与公共说理空间'}
          </text>
        </svg>
      </div>

      <div className="flex items-center gap-3 text-xs">
        <span className="text-[var(--accent-ultramarine)] font-medium">理性商谈空间</span>
        <input
          type="range"
          min={15}
          max={85}
          value={colonization}
          onChange={(e) => setColonization(Number(e.target.value))}
          className="h-2 flex-1 accent-[var(--accent-gold)]"
          aria-label="系统殖民生活世界程度滑块"
        />
        <span className="text-[var(--accent-terracotta)] font-medium">金钱与权力扩张</span>
      </div>

      <div className="subtle-surface rounded-xl p-4 text-sm leading-relaxed text-[var(--text-primary)]">
        <strong>交往行动三项检验标尺：</strong>
        每一句真诚的公共发言都同时向听众开放质询——① 它符合客观事实吗（<strong>真实性</strong>）？② 它符合公正规范吗（<strong>正当性</strong>）？③ 说话者真心地这么相信吗（<strong>真诚性</strong>）？
      </div>
    </div>
  );
};
