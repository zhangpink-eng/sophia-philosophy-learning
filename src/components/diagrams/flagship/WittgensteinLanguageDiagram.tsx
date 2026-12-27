import React, { useState } from 'react';

const GAMES = [
  { id: 'site', label: '建筑工地', meaning: '指令：“快把那块板砖递给我！”', color: 'var(--accent-terracotta)' },
  { id: 'dict', label: '汉语词典', meaning: '定义：“用黏土烧制而成的建筑块材。”', color: 'var(--accent-ultramarine)' },
  { id: 'joke', label: '幽默玩笑', meaning: '修辞：“小心我拿板砖拍醒你！”', color: 'var(--accent-gold)' },
  { id: 'poem', label: '历史叙事', meaning: '隐喻：“每一块青砖都见证了帝国兴衰。”', color: 'var(--accent-plum)' },
];

export const WittgensteinLanguageDiagram: React.FC = () => {
  const [era, setEra] = useState<'early' | 'late'>('late');
  const [gameIdx, setGameIdx] = useState(0);
  const activeGame = GAMES[gameIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setEra('early')}
            className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
            style={{
              backgroundColor: era === 'early' ? 'color-mix(in srgb, var(--accent-ultramarine) 16%, var(--bg-surface))' : 'var(--bg-surface)',
              borderColor: era === 'early' ? 'var(--accent-ultramarine)' : 'var(--border-color)',
              color: era === 'early' ? 'var(--accent-ultramarine)' : 'var(--text-secondary)',
            }}
          >
            前期《逻辑哲学论》：图像论
          </button>
          <button
            type="button"
            onClick={() => setEra('late')}
            className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
            style={{
              backgroundColor: era === 'late' ? 'color-mix(in srgb, var(--accent-plum) 16%, var(--bg-surface))' : 'var(--bg-surface)',
              borderColor: era === 'late' ? 'var(--accent-plum)' : 'var(--border-color)',
              color: era === 'late' ? 'var(--accent-plum)' : 'var(--text-secondary)',
            }}
          >
            后期《哲学研究》：语言游戏
          </button>
        </div>
        {era === 'late' && (
          <div className="flex flex-wrap gap-1.5">
            {GAMES.map((g, i) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGameIdx(i)}
                className="rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition"
                style={{
                  backgroundColor: gameIdx === i ? `color-mix(in srgb, ${g.color} 16%, var(--bg-surface))` : 'var(--bg-surface)',
                  borderColor: gameIdx === i ? g.color : 'var(--border-color)',
                  color: gameIdx === i ? g.color : 'var(--text-secondary)',
                }}
              >
                {g.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        {era === 'early' ? (
          <svg viewBox="0 0 760 190" className="w-full" role="img" aria-label="维特根斯坦前期图像论">
            {/* Left: Proposition */}
            <rect x="40" y="34" width="230" height="122" rx="12" fill="color-mix(in srgb, var(--accent-ultramarine) 10%, var(--bg-surface))" stroke="var(--accent-ultramarine)" strokeWidth="1.8" />
            <text x="155" y="58" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent-ultramarine)">
              语言命题（逻辑地图）
            </text>
            <circle cx="104" cy="106" r="14" fill="var(--accent-ultramarine)" />
            <circle cx="206" cy="106" r="14" fill="var(--accent-gold)" />
            <line x1="118" y1="106" x2="192" y2="106" stroke="var(--text-primary)" strokeWidth="2" />
            <text x="155" y="138" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
              原子词项 a — 关系 R — b
            </text>

            {/* Isomorphism lines */}
            <line x1="274" y1="78" x2="486" y2="78" stroke="var(--accent-gold)" strokeWidth="2" strokeDasharray="5 4" />
            <line x1="274" y1="112" x2="486" y2="112" stroke="var(--accent-gold)" strokeWidth="2" strokeDasharray="5 4" />
            <text x="380" y="68" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--accent-gold)">
              逻辑同构 · 一一对应
            </text>
            <text x="380" y="138" textAnchor="middle" fontSize="10" fill="var(--text-muted)">
              超出边界：保持沉默
            </text>

            {/* Right: Atomic Fact */}
            <rect x="490" y="34" width="230" height="122" rx="12" fill="color-mix(in srgb, var(--accent-sage) 10%, var(--bg-surface))" stroke="var(--accent-sage)" strokeWidth="1.8" />
            <text x="605" y="58" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent-sage)">
              现实原子事态（世界）
            </text>
            <rect x="540" y="92" width="28" height="28" rx="4" fill="var(--accent-ultramarine)" />
            <rect x="642" y="92" width="28" height="28" rx="4" fill="var(--accent-gold)" />
            <line x1="568" y1="106" x2="642" y2="106" stroke="var(--text-primary)" strokeWidth="2" />
            <text x="605" y="138" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
              客体 x — 实际关系 — y
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 760 190" className="w-full" role="img" aria-label="维特根斯坦后期语言游戏">
            {/* Center word */}
            <circle cx="150" cy="95" r="46" fill="var(--bg-surface)" stroke={activeGame.color} strokeWidth="2.8" />
            <text x="150" y="90" textAnchor="middle" fontSize="11" fill="var(--text-muted)">
              同一个词
            </text>
            <text x="150" y="114" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--text-primary)">
              “砖！”
            </text>

            {/* Branch nodes */}
            {GAMES.map((g, i) => {
              const cy = 34 + i * 41;
              const isSel = i === gameIdx;
              return (
                <g key={g.id} onClick={() => setGameIdx(i)} className="cursor-pointer">
                  <line
                    x1="196"
                    y1="95"
                    x2="288"
                    y2={cy}
                    stroke={isSel ? g.color : 'var(--border-strong)'}
                    strokeWidth={isSel ? 2.5 : 1.2}
                    strokeDasharray={isSel ? undefined : '4 4'}
                  />
                  <rect
                    x="290"
                    y={cy - 16}
                    width="430"
                    height="32"
                    rx="8"
                    fill={isSel ? `color-mix(in srgb, ${g.color} 16%, var(--bg-surface))` : 'var(--bg-surface)'}
                    stroke={isSel ? g.color : 'var(--border-color)'}
                    strokeWidth={isSel ? 2 : 1}
                  />
                  <text x="308" y={cy + 4} fontSize="11.5" fontWeight="700" fill={isSel ? g.color : 'var(--text-secondary)'}>
                    {g.label}
                  </text>
                  <text x="392" y={cy + 4} fontSize="11.5" fill={isSel ? 'var(--text-primary)' : 'var(--text-muted)'}>
                    {g.meaning}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      <div className="subtle-surface rounded-xl p-4 text-sm leading-relaxed text-[var(--text-primary)]">
        {era === 'early' ? (
          <p>
            <strong className="text-[var(--accent-ultramarine)]">前期“图像论”核心：</strong>
            语言像精密地图，唯有与客观原子事实逻辑同构的句子才有真假意义；伦理、美与人生终极意义超越边界，只能“显示”而不能说出。
          </p>
        ) : (
          <p>
            <strong style={{ color: activeGame.color }}>后期“语言游戏” · {activeGame.label}：</strong>
            {activeGame.meaning}——脱离实际语境与规则，孤立地问“这个词的本质是什么？”往往正是哲学迷路的开端。<strong>意义即使用！</strong>
          </p>
        )}
      </div>
    </div>
  );
};
