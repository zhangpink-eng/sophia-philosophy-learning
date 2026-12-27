import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Crown, RotateCcw } from 'lucide-react';
import {
  ARCHON_CARDS,
  ARCHON_ENDINGS,
  type ArchonDelta,
  type ArchonMetricKey,
} from '../../data/gamesData';
import { CULTURAL_DOMAIN_META } from '../../data/culturalEchoes';
import { PHILOSOPHER_MAP } from '../../data/philosophers';
import { useStudy } from '../../context/StudyContext';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const METRICS: { key: ArchonMetricKey; label: string; color: string }[] = [
  { key: 'reason', label: '理性科学', color: 'var(--accent-ultramarine)' },
  { key: 'freedom', label: '个人自由', color: 'var(--accent-sage)' },
  { key: 'order', label: '社会秩序', color: 'var(--accent-terracotta)' },
  { key: 'meaning', label: '信仰意义', color: 'var(--accent-gold)' },
];

const INITIAL_STATS: Record<ArchonMetricKey, number> = {
  reason: 50,
  freedom: 50,
  order: 50,
  meaning: 50,
};

export const ArchonReignsGame: React.FC = () => {
  const { recordGameResult } = useStudy();
  const [seed, setSeed] = useState(0);
  const deck = useMemo(() => {
    void seed;
    return shuffle(ARCHON_CARDS);
  }, [seed]);

  const [turn, setTurn] = useState(0);
  const [stats, setStats] = useState<Record<ArchonMetricKey, number>>(INITIAL_STATS);
  const [lastChoice, setLastChoice] = useState<{
    philosopherId: string;
    comment: string;
  } | null>(null);
  const [hoverSide, setHoverSide] = useState<'left' | 'right' | null>(null);
  const [endingId, setEndingId] = useState<string | null>(null);

  const maxTurns = 10;
  const currentCard = deck[turn % deck.length];
  const previewDelta: ArchonDelta = hoverSide ? currentCard[hoverSide].delta : {};

  const restart = () => {
    setSeed((s) => s + 1);
    setTurn(0);
    setStats(INITIAL_STATS);
    setLastChoice(null);
    setHoverSide(null);
    setEndingId(null);
  };

  const applyChoice = (side: 'left' | 'right') => {
    if (endingId) return;
    const choice = currentCard[side];
    const next: Record<ArchonMetricKey, number> = { ...stats };
    METRICS.forEach(({ key }) => {
      next[key] = Math.max(0, Math.min(100, next[key] + (choice.delta[key] ?? 0)));
    });
    setStats(next);
    setHoverSide(null);
    setLastChoice({ philosopherId: choice.philosopherId, comment: choice.comment });

    for (const { key } of METRICS) {
      if (next[key] <= 0) {
        const eid = `${key}-low`;
        setEndingId(eid);
        recordGameResult({ game: 'archon', score: turn + 1, endingId: eid, won: false });
        return;
      }
      if (next[key] >= 100) {
        const eid = `${key}-high`;
        setEndingId(eid);
        recordGameResult({ game: 'archon', score: turn + 1, endingId: eid, won: false });
        return;
      }
    }

    if (turn + 1 >= maxTurns) {
      setEndingId('victory');
      recordGameResult({ game: 'archon', score: maxTurns, endingId: 'victory', won: true });
    } else {
      setTurn((t) => t + 1);
    }
  };

  const ending = endingId ? ARCHON_ENDINGS[endingId] : null;
  const lastPhil = lastChoice ? PHILOSOPHER_MAP[lastChoice.philosopherId] : null;
  const domainColor =
    currentCard.domain === 'philosophy'
      ? 'var(--accent-sage)'
      : CULTURAL_DOMAIN_META[currentCard.domain].color;
  const domainLabel =
    currentCard.domain === 'philosophy'
      ? '哲学'
      : CULTURAL_DOMAIN_META[currentCard.domain].short;

  return (
    <div className="space-y-6">
      {/* 4 Equilibrium meters */}
      <div className="card-editorial grid grid-cols-2 gap-4 rounded-2xl p-5 sm:grid-cols-4">
        {METRICS.map(({ key, label, color }) => {
          const val = stats[key];
          const affected = Boolean(previewDelta[key]);
          return (
            <div key={key} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--text-primary)]">{label}</span>
                <span className="flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                  {affected && (
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                  )}
                  {val}
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-[var(--border-color)]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${val}%`, backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {ending ? (
        <div className="card-editorial animate-fade-up space-y-4 rounded-3xl p-8 text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--accent-gold)_16%,transparent)] text-[var(--accent-gold)]">
            <Crown className="h-7 w-7" />
          </div>
          <div className="text-xs font-semibold text-[var(--accent-terracotta)]">
            {ending.trigger} · 执政 {Math.min(maxTurns, turn + (ending.id === 'victory' ? 1 : 1))} 回合
          </div>
          <h3 className="font-serif-editorial text-3xl font-bold text-[var(--text-primary)]">
            {ending.title}
          </h3>
          <p className="prose-philosophy mx-auto max-w-xl text-sm text-[var(--text-secondary)]">
            {ending.desc}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {PHILOSOPHER_MAP[ending.philosopherId] && (
              <Link
                to={`/philosopher/${ending.philosopherId}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-2.5 text-xs font-semibold hover:border-[var(--accent-gold)]"
              >
                反思对应思想家：{PHILOSOPHER_MAP[ending.philosopherId].name} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-terracotta)] px-5 py-2.5 text-xs font-semibold text-white"
            >
              <RotateCcw className="h-4 w-4" /> 重新治理城邦
            </button>
          </div>
        </div>
      ) : (
        <div className="card-editorial animate-fade-up space-y-5 rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span
                className="rounded-full px-2.5 py-0.5 font-semibold"
                style={{
                  backgroundColor: `color-mix(in srgb, ${domainColor} 14%, transparent)`,
                  color: domainColor,
                }}
              >
                {domainLabel} · {currentCard.eraTag}
              </span>
            </div>
            <span className="font-semibold text-[var(--accent-gold)]">
              执政回合 {turn + 1} / {maxTurns}
            </span>
          </div>

          <div className="py-2 text-center">
            <h3 className="font-serif-editorial text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {currentCard.title}
            </h3>
            <p className="prose-philosophy mx-auto mt-3 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
              {currentCard.prompt}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {(['left', 'right'] as const).map((side) => {
              const ch = currentCard[side];
              const isLeft = side === 'left';
              return (
                <button
                  key={side}
                  type="button"
                  onMouseEnter={() => setHoverSide(side)}
                  onMouseLeave={() => setHoverSide(null)}
                  onClick={() => applyChoice(side)}
                  className="rounded-2xl border p-4 text-left transition hover:-translate-y-0.5"
                  style={{
                    borderColor: isLeft ? 'var(--accent-ultramarine)' : 'var(--accent-terracotta)',
                    backgroundColor: isLeft
                      ? 'color-mix(in srgb, var(--accent-ultramarine) 8%, var(--bg-page))'
                      : 'color-mix(in srgb, var(--accent-terracotta) 8%, var(--bg-page))',
                  }}
                >
                  <div
                    className="text-sm font-bold"
                    style={{ color: isLeft ? 'var(--accent-ultramarine)' : 'var(--accent-terracotta)' }}
                  >
                    {isLeft ? '← ' : ''}{ch.label}{!isLeft ? ' →' : ''}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {METRICS.filter((m) => Boolean(ch.delta[m.key])).map((m) => (
                      <span
                        key={m.key}
                        className="rounded-md px-1.5 py-0.5 text-[10px] font-medium"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${m.color} 15%, transparent)`,
                          color: m.color,
                        }}
                      >
                        {m.label}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {lastChoice && lastPhil && !ending && (
        <div className="subtle-surface animate-fade-up flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-3 text-xs">
          <div>
            <strong className="text-[var(--accent-gold)]">
              上一决策神似「{lastPhil.name}」：
            </strong>
            <span className="text-[var(--text-primary)]">{lastChoice.comment}</span>
          </div>
          <Link to={`/philosopher/${lastPhil.id}`} className="font-medium text-[var(--accent-gold)] hover:underline">
            查看他 →
          </Link>
        </div>
      )}
    </div>
  );
};
