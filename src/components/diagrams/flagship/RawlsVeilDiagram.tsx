import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const SCHEMES = [
  {
    id: 'rawls',
    name: '罗尔斯差异原则',
    bars: [95, 72, 58, 48],
    note: '允许顶尖人才获更高报酬激励创新，但必须确保处境最不利群体（第 4 组）达到所有可行方案中的最高水平（Maximin）！',
    pass: true,
  },
  {
    id: 'util',
    name: '纯总收益最大化',
    bars: [130, 88, 52, 18],
    note: '总高度最高（总分 288 vs 罗尔斯 273），但最不利者处境极度脆弱——戴上无知之幕后，你敢赌自己不会抽到第 4 组吗？',
    pass: false,
  },
  {
    id: 'equal',
    name: '绝对僵化均分',
    bars: [42, 42, 42, 42],
    note: '虽然人人绝对相等，但抹杀激励导致蛋糕缩水——连最不利者（42）的实际生活也低于罗尔斯方案（48）！',
    pass: false,
  },
];

const LABELS = ['天赋/出身前 25%', '中上层 25%', '普通工薪 25%', '最不利群体 25%'];

export const RawlsVeilDiagram: React.FC = () => {
  const [veilOn, setVeilOn] = useState(true);
  const [schemeIdx, setSchemeIdx] = useState(0);
  const scheme = SCHEMES[schemeIdx];
  const total = scheme.bars.reduce((a, b) => a + b, 0);
  const worst = Math.min(...scheme.bars);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {SCHEMES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSchemeIdx(idx)}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
              style={{
                backgroundColor: schemeIdx === idx ? 'color-mix(in srgb, var(--accent-plum) 15%, var(--bg-surface))' : 'var(--bg-surface)',
                borderColor: schemeIdx === idx ? 'var(--accent-plum)' : 'var(--border-color)',
                color: schemeIdx === idx ? 'var(--accent-plum)' : 'var(--text-secondary)',
              }}
            >
              {s.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setVeilOn((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_14%,var(--bg-surface))] px-3 py-1 text-xs font-medium text-[var(--accent-gold)]"
        >
          {veilOn ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          {veilOn ? '无知之幕：已拉上 (隐藏身份)' : '无知之幕：已拉开 (暴露私利)'}
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-3">
        <svg viewBox="0 0 760 220" className="w-full" role="img" aria-label="罗尔斯无知之幕与正义两原则模拟器">
          {/* Bars */}
          {scheme.bars.map((val, i) => {
            const x = 76 + i * 165;
            const h = Math.min(132, val * 0.96);
            const y = 166 - h;
            const isWorst = i === 3;
            const barColor = isWorst ? 'var(--accent-sage)' : i === 0 ? 'var(--accent-gold)' : 'var(--accent-ultramarine)';
            return (
              <g key={LABELS[i]}>
                <rect
                  x={x}
                  y={y}
                  width="98"
                  height={h}
                  rx="8"
                  fill={barColor}
                  opacity={isWorst ? 0.95 : 0.72}
                  style={{ transition: 'all 320ms ease' }}
                />
                <text x={x + 49} y={y - 8} textAnchor="middle" fontSize="12" fontWeight="700" fill={barColor}>
                  {val}
                </text>
                <text x={x + 49} y="188" textAnchor="middle" fontSize="10.5" fill="var(--text-secondary)">
                  {veilOn ? '??? 未知身份' : LABELS[i]}
                </text>
              </g>
            );
          })}

          {/* Baseline */}
          <line x1="44" y1="166" x2="716" y2="166" stroke="var(--border-strong)" strokeWidth="1.8" />

          {/* Veil curtain overlay badge */}
          {veilOn && (
            <g>
              <rect
                x="56"
                y="171"
                width="648"
                height="26"
                rx="6"
                fill="color-mix(in srgb, var(--accent-plum) 18%, var(--bg-surface))"
                stroke="var(--accent-plum)"
                strokeDasharray="5 3"
              />
              <text x="380" y="188" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--accent-plum)">
                无知之幕已遮蔽：你不知道自己投胎后会落入哪一组
              </text>
            </g>
          )}

          {/* Summary KPI */}
          <text x="380" y="24" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="var(--text-primary)">
            社会总量：{total} ｜ 最不利群体底线：{worst} ｜ {scheme.pass ? '✓ 通过 Maximin 差异原则' : '✗ 存在底线受损风险'}
          </text>
        </svg>
      </div>

      <div
        className="rounded-xl border p-4 text-sm leading-relaxed"
        style={{
          backgroundColor: scheme.pass
            ? 'color-mix(in srgb, var(--accent-sage) 11%, var(--bg-surface))'
            : 'color-mix(in srgb, var(--accent-terracotta) 10%, var(--bg-surface))',
          borderColor: scheme.pass
            ? 'color-mix(in srgb, var(--accent-sage) 35%, transparent)'
            : 'color-mix(in srgb, var(--accent-terracotta) 35%, transparent)',
        }}
      >
        <div className="font-serif-editorial text-base font-semibold" style={{ color: scheme.pass ? 'var(--accent-sage)' : 'var(--accent-terracotta)' }}>
          {scheme.name} — 最不利者福祉指数：{worst}
        </div>
        <p className="mt-1 text-[var(--text-primary)]">{scheme.note}</p>
      </div>
    </div>
  );
};
