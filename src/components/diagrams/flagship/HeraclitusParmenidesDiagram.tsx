import React, { useState } from 'react';

interface Props {
  focus?: 'heraclitus' | 'parmenides';
}

export const HeraclitusParmenidesDiagram: React.FC<Props> = ({ focus = 'heraclitus' }) => {
  const [slider, setSlider] = useState(focus === 'heraclitus' ? 18 : 82);

  const isFlow = slider < 40;
  const isBeing = slider > 60;
  const waveAmp = Math.max(1, ((100 - slider) / 100) * 18);
  const sphereOpacity = Math.min(1, slider / 100);
  const riverOpacity = Math.min(1, (100 - slider) / 100);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-[var(--text-secondary)]">
          拖动滑块，感受古希腊本体论第一次大分裂：流变之河 ↔ 永恒之球
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSlider(15)}
            className="rounded-full border border-[var(--border-color)] px-3 py-1 text-xs transition hover:border-[var(--accent-terracotta)]"
            style={{
              backgroundColor: isFlow ? 'color-mix(in srgb, var(--accent-terracotta) 14%, var(--bg-surface))' : 'var(--bg-surface)',
              color: isFlow ? 'var(--accent-terracotta)' : 'var(--text-secondary)',
            }}
          >
            赫拉克利特（流变）
          </button>
          <button
            type="button"
            onClick={() => setSlider(50)}
            className="rounded-full border border-[var(--border-color)] px-3 py-1 text-xs transition hover:border-[var(--accent-gold)]"
            style={{
              backgroundColor: !isFlow && !isBeing ? 'color-mix(in srgb, var(--accent-gold) 16%, var(--bg-surface))' : 'var(--bg-surface)',
              color: !isFlow && !isBeing ? 'var(--accent-gold)' : 'var(--text-secondary)',
            }}
          >
            柏拉图综合
          </button>
          <button
            type="button"
            onClick={() => setSlider(88)}
            className="rounded-full border border-[var(--border-color)] px-3 py-1 text-xs transition hover:border-[var(--accent-ultramarine)]"
            style={{
              backgroundColor: isBeing ? 'color-mix(in srgb, var(--accent-ultramarine) 14%, var(--bg-surface))' : 'var(--bg-surface)',
              color: isBeing ? 'var(--accent-ultramarine)' : 'var(--text-secondary)',
            }}
          >
            巴门尼德（存在）
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 220" className="w-full" role="img" aria-label="赫拉克利特与巴门尼德对比图">
          <defs>
            <linearGradient id="hp-river" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="var(--accent-terracotta)" stopOpacity="0.85" />
              <stop offset="100%" stopColor="var(--accent-gold)" stopOpacity="0.4" />
            </linearGradient>
            <radialGradient id="hp-sphere" cx="38%" cy="34%" r="65%">
              <stop offset="0%" stopColor="var(--bg-surface)" stopOpacity="0.95" />
              <stop offset="55%" stopColor="var(--accent-ultramarine)" stopOpacity="0.6" />
              <stop offset="100%" stopColor="var(--accent-ultramarine)" stopOpacity="0.95" />
            </radialGradient>
          </defs>

          {/* Left: Flowing river / fire */}
          <g opacity={0.25 + riverOpacity * 0.75}>
            <text x="160" y="34" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--accent-terracotta)">
              赫拉克利特 · 万物皆流
            </text>
            {[0, 1, 2].map((i) => {
              const y = 78 + i * 28;
              return (
                <path
                  key={i}
                  d={`M 30 ${y} Q 95 ${y - waveAmp}, 160 ${y} T 290 ${y}`}
                  fill="none"
                  stroke="url(#hp-river)"
                  strokeWidth={4 - i * 0.6}
                  strokeLinecap="round"
                />
              );
            })}
            <path
              d={`M 160 175 C ${135 - waveAmp * 0.5} 145, ${148} 122, 160 ${105 - waveAmp * 0.6} C 172 122, ${185 + waveAmp * 0.5} 145, 160 175 Z`}
              fill="var(--accent-terracotta)"
              opacity={0.75}
            />
            <text x="160" y="200" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
              火 · 对立张力 · 逻各斯秩序
            </text>
          </g>

          {/* Center bridge */}
          <line x1="330" y1="110" x2="430" y2="110" stroke="var(--border-strong)" strokeDasharray="4 4" strokeWidth="1.5" />
          <circle
            cx={330 + (slider / 100) * 100}
            cy="110"
            r="9"
            fill={!isFlow && !isBeing ? 'var(--accent-gold)' : isFlow ? 'var(--accent-terracotta)' : 'var(--accent-ultramarine)'}
          />
          <text x="380" y="88" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
            张力光谱 {slider}%
          </text>

          {/* Right: Immutable sphere */}
          <g opacity={0.25 + sphereOpacity * 0.75}>
            <text x="600" y="34" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--accent-ultramarine)">
              巴门尼德 · 存在不动
            </text>
            <circle cx="600" cy="112" r={54 + sphereOpacity * 8} fill="url(#hp-sphere)" stroke="var(--accent-ultramarine)" strokeWidth="2" />
            <ellipse cx="600" cy="112" rx={54 + sphereOpacity * 8} ry="18" fill="none" stroke="var(--bg-surface)" strokeOpacity="0.45" strokeDasharray="4 3" />
            <text x="600" y="117" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--bg-surface)">
              τὸ ὄν (存在)
            </text>
            <text x="600" y="200" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">
              永恒唯一 · 不生不灭 · 完满之球
            </text>
          </g>
        </svg>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs font-medium text-[var(--accent-terracotta)]">流变 (感官经验)</span>
        <input
          type="range"
          min={0}
          max={100}
          value={slider}
          onChange={(e) => setSlider(Number(e.target.value))}
          className="h-2 flex-1 accent-[var(--accent-gold)]"
          aria-label="流变与存在光谱滑块"
        />
        <span className="text-xs font-medium text-[var(--accent-ultramarine)]">永恒 (纯逻辑)</span>
      </div>

      <div className="subtle-surface rounded-xl p-3.5 text-sm leading-relaxed text-[var(--text-primary)]">
        {isFlow && (
          <p>
            <strong className="text-[var(--accent-terracotta)]">赫拉克利特视角：</strong>
            我们眼前没有静止不变的孤立物，一切都像奔涌之河与跃动活火。真正恒常的不是某块死物，而是支配冲突与转化的<strong>逻各斯（Logos）</strong>比例尺度。
          </p>
        )}
        {!isFlow && !isBeing && (
          <p>
            <strong className="text-[var(--accent-gold)]">后来柏拉图的调和之路：</strong>
            世界被一分为二——感官世界听从赫拉克利特（流动易变），而超感官的<strong>理念世界</strong>则满足巴门尼德（永恒不变）。两千多年形而上学正从此发端！
          </p>
        )}
        {isBeing && (
          <p>
            <strong className="text-[var(--accent-ultramarine)]">巴门尼德视角：</strong>
            “非存在”既无法思想也无法存在，因此从无到有的变化与虚空运动皆属感官幻象（意见）。唯有经得起逻辑检验、处处均匀圆满的<strong>唯一存在</strong>才是真理。
          </p>
        )}
      </div>
    </div>
  );
};
