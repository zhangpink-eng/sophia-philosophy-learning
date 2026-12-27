import React, { useState } from 'react';

export const BeauvoirOtherDiagram: React.FC = () => {
  const [view, setView] = useState<'essentialism' | 'construction' | 'reciprocity'>('construction');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'essentialism' as const, label: '旧神话：先天本质论', color: 'var(--accent-terracotta)' },
          { id: 'construction' as const, label: '波伏娃剖析：历史建构“第二性”', color: 'var(--accent-plum)' },
          { id: 'reciprocity' as const, label: '解放愿景：双向自由承认', color: 'var(--accent-sage)' },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setView(btn.id)}
            className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
            style={{
              backgroundColor: view === btn.id ? `color-mix(in srgb, ${btn.color} 15%, var(--bg-surface))` : 'var(--bg-surface)',
              borderColor: view === btn.id ? btn.color : 'var(--border-color)',
              color: view === btn.id ? btn.color : 'var(--text-secondary)',
            }}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 215" className="w-full" role="img" aria-label="波伏娃第二性主体与他者建构模型">
          {view === 'essentialism' && (
            <g>
              <rect x="60" y="54" width="230" height="106" rx="14" fill="color-mix(in srgb, var(--accent-ultramarine) 14%, var(--bg-surface))" stroke="var(--accent-ultramarine)" strokeWidth="2" />
              <text x="175" y="96" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--accent-ultramarine)">生理 = 绝对命运？</text>
              <text x="175" y="122" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">“男性天生理性与向外征服”</text>

              <line x1="296" y1="107" x2="464" y2="107" stroke="var(--accent-terracotta)" strokeWidth="2" strokeDasharray="5 4" />
              <text x="380" y="95" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--accent-terracotta)">贴上永久标签</text>

              <rect x="470" y="54" width="230" height="106" rx="14" fill="color-mix(in srgb, var(--accent-terracotta) 12%, var(--bg-surface))" stroke="var(--accent-terracotta)" strokeWidth="2" />
              <text x="585" y="96" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--accent-terracotta)">固定为“第二性”</text>
              <text x="585" y="122" textAnchor="middle" fontSize="11" fill="var(--text-secondary)">“女性天生温顺、依附与内在”</text>
            </g>
          )}

          {view === 'construction' && (
            <g>
              {/* Left: Subject One */}
              <circle cx="155" cy="108" r="64" fill="color-mix(in srgb, var(--accent-ultramarine) 16%, var(--bg-surface))" stroke="var(--accent-ultramarine)" strokeWidth="2.4" />
              <text x="155" y="100" textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--accent-ultramarine)">绝对主体 (一)</text>
              <text x="155" y="122" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">拥有定义权与超越性</text>

              {/* Cultural mold arrows */}
              {['童年玩具与期待', '神话 / 文学凝视', '教育与经济依附'].map((label, i) => {
                const y = 62 + i * 46;
                return (
                  <g key={label}>
                    <line x1="226" y1={y} x2="532" y2={y} stroke="var(--accent-plum)" strokeWidth="1.8" strokeDasharray="4 3" />
                    <rect x="308" y={y - 13} width="144" height="24" rx="12" fill="var(--bg-surface)" stroke="var(--accent-plum)" strokeWidth="1.2" />
                    <text x="380" y={y + 3} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--accent-plum)">{label}</text>
                  </g>
                );
              })}

              {/* Right: Absolute Other */}
              <circle cx="605" cy="108" r="56" fill="color-mix(in srgb, var(--accent-plum) 15%, var(--bg-surface))" stroke="var(--accent-plum)" strokeWidth="2" strokeDasharray="6 3" />
              <text x="605" y="100" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent-plum)">被塑为他者 (二)</text>
              <text x="605" y="122" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">被困于重复内在性</text>
            </g>
          )}

          {view === 'reciprocity' && (
            <g>
              <circle cx="215" cy="108" r="62" fill="color-mix(in srgb, var(--accent-sage) 15%, var(--bg-surface))" stroke="var(--accent-sage)" strokeWidth="2.4" />
              <text x="215" y="102" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--accent-sage)">自由主体 A</text>
              <text x="215" y="122" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">独立 · 照料 · 创造</text>

              <line x1="286" y1="98" x2="474" y2="98" stroke="var(--accent-gold)" strokeWidth="2.4" />
              <line x1="286" y1="118" x2="474" y2="118" stroke="var(--accent-gold)" strokeWidth="2.4" />
              <text x="380" y="86" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent-gold)">彼此平等承认 ⇄</text>
              <text x="380" y="140" textAnchor="middle" fontSize="10" fill="var(--text-muted)">自由不再以奴役另一方为代价</text>

              <circle cx="545" cy="108" r="62" fill="color-mix(in srgb, var(--accent-sage) 15%, var(--bg-surface))" stroke="var(--accent-sage)" strokeWidth="2.4" />
              <text x="545" y="102" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="var(--accent-sage)">自由主体 B</text>
              <text x="545" y="122" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">独立 · 照料 · 创造</text>
            </g>
          )}
        </svg>
      </div>

      <div className="subtle-surface rounded-xl p-4 text-sm leading-relaxed text-[var(--text-primary)]">
        {view === 'essentialism' && (
          <p>
            <strong className="text-[var(--accent-terracotta)]">本质论幻觉：</strong>
            将社会历史的偶然分工包装成“永恒不变的生物天性”，从而掩盖了个体原本拥有的自由筹划空间。
          </p>
        )}
        {view === 'construction' && (
          <p>
            <strong className="text-[var(--accent-plum)]">“女人不是天生的，而是变成的”：</strong>
            教育、文化神话、经济依附与他者凝视共同编织出一套不对称剧本，迫使另一方作为“绝对他者”围绕中心旋转。
          </p>
        )}
        {view === 'reciprocity' && (
          <p>
            <strong className="text-[var(--accent-sage)]">真正的解放：</strong>
            不是把一方变成另一种霸权，而是拆除主体/他者的等级高墙，让每个人都能自由地在联结照料与世界创造间展开自己。
          </p>
        )}
      </div>
    </div>
  );
};
