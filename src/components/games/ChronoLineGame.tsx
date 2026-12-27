import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, RotateCcw, Trophy } from 'lucide-react';
import { CHRONO_CARDS, type ChronoCard } from '../../data/gamesData';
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

const DOMAIN_BADGE = (domain: ChronoCard['domain']) => {
  if (domain === 'philosophy') {
    return { label: '哲学', color: 'var(--accent-sage)', bg: 'color-mix(in srgb, var(--accent-sage) 14%, var(--bg-surface))' };
  }
  const m = CULTURAL_DOMAIN_META[domain];
  return { label: m.short, color: m.color, bg: m.bg };
};

export const ChronoLineGame: React.FC = () => {
  const { recordGameResult } = useStudy();
  const [seed, setSeed] = useState(0);

  const deck = useMemo(() => {
    void seed;
    return shuffle(CHRONO_CARDS);
  }, [seed]);

  const [timeline, setTimeline] = useState<ChronoCard[]>(() => [deck[0]]);
  const [cursor, setCursor] = useState(1);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [placedCorrect, setPlacedCorrect] = useState(0);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    card: ChronoCard;
  } | null>(null);
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const currentCard = status === 'playing' ? deck[cursor] : null;
  const targetCount = 8;

  const restart = () => {
    const nextDeck = shuffle(CHRONO_CARDS);
    setSeed((s) => s + 1);
    setTimeline([nextDeck[0]]);
    setCursor(1);
    setLives(3);
    setStreak(0);
    setPlacedCorrect(0);
    setFeedback(null);
    setStatus('playing');
  };

  const handleInsert = (slotIdx: number) => {
    if (!currentCard || status !== 'playing') return;

    const prevYear = slotIdx === 0 ? -Infinity : timeline[slotIdx - 1].year;
    const nextYear = slotIdx === timeline.length ? Infinity : timeline[slotIdx].year;
    const isCorrect = currentCard.year >= prevYear && currentCard.year <= nextYear;

    const correctIdx = timeline.findIndex((c) => c.year >= currentCard.year);
    const insertAt = isCorrect ? slotIdx : correctIdx === -1 ? timeline.length : correctIdx;
    const nextTimeline = [...timeline];
    nextTimeline.splice(insertAt, 0, currentCard);
    setTimeline(nextTimeline);
    setFeedback({ ok: isCorrect, card: currentCard });

    const nextPlaced = isCorrect ? placedCorrect + 1 : placedCorrect;
    const nextLives = isCorrect ? lives : lives - 1;
    setPlacedCorrect(nextPlaced);
    setLives(nextLives);
    setStreak(isCorrect ? streak + 1 : 0);

    if (nextPlaced >= targetCount) {
      setStatus('won');
      recordGameResult({ game: 'chrono', score: nextPlaced });
    } else if (nextLives <= 0) {
      setStatus('lost');
      recordGameResult({ game: 'chrono', score: nextPlaced });
    } else {
      setCursor((c) => c + 1);
    }
  };

  return (
    <div className="space-y-6">
      {/* Status Bar */}
      <div className="card-editorial flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className="h-4 w-4 transition"
                fill={i < lives ? 'var(--accent-terracotta)' : 'none'}
                color={i < lives ? 'var(--accent-terracotta)' : 'var(--border-strong)'}
              />
            ))}
          </div>
          <span className="font-semibold text-[var(--text-primary)]">
            已排定：{placedCorrect} / {targetCount}
          </span>
          {streak >= 2 && (
            <span className="rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_18%,transparent)] px-2.5 py-0.5 font-semibold text-[var(--accent-gold)]">
              连击 ×{streak}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={restart}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> 重新开局
        </button>
      </div>

      {/* Active card to place */}
      {status === 'playing' && currentCard && (
        <div className="card-editorial animate-fade-up rounded-3xl border-[var(--accent-gold)]/50 p-6 text-center">
          <div className="flex items-center justify-center gap-2 text-xs">
            <span
              className="rounded-full px-2.5 py-0.5 font-semibold"
              style={{
                backgroundColor: DOMAIN_BADGE(currentCard.domain).bg,
                color: DOMAIN_BADGE(currentCard.domain).color,
              }}
            >
              {DOMAIN_BADGE(currentCard.domain).label}
            </span>
            <span className="text-[var(--text-muted)]">请判断它发生在下面时间轴的哪个空位</span>
          </div>
          <h3 className="font-serif-editorial mt-3 text-2xl font-bold text-[var(--text-primary)]">
            {currentCard.title}
          </h3>
          <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
            年份已隐藏 —— 点击下方任一「插入此处」槽位落牌！
          </p>
        </div>
      )}

      {/* End state */}
      {status !== 'playing' && (
        <div className="card-editorial animate-fade-up space-y-3 rounded-3xl p-6 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--accent-gold)_16%,transparent)] text-[var(--accent-gold)]">
            <Trophy className="h-6 w-6" />
          </div>
          <h3 className="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
            {status === 'won' ? '时间线守望成功！' : '本局挑战结束'}
          </h3>
          <p className="text-sm text-[var(--text-secondary)]">
            你成功排对了 <strong>{placedCorrect}</strong> 张文明里程碑卡牌
            {placedCorrect >= 6 && '，已解锁「时间线守望者」徽章！'}
          </p>
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-terracotta)] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <RotateCcw className="h-4 w-4" /> 再玩一局
          </button>
        </div>
      )}

      {/* Instant feedback */}
      {feedback && (
        <div
          className="animate-fade-up rounded-2xl border p-4 text-sm"
          style={{
            backgroundColor: feedback.ok
              ? 'color-mix(in srgb, var(--accent-sage) 11%, var(--bg-surface))'
              : 'color-mix(in srgb, var(--accent-terracotta) 10%, var(--bg-surface))',
            borderColor: feedback.ok ? 'var(--accent-sage)' : 'var(--accent-terracotta)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span
              className="font-bold"
              style={{ color: feedback.ok ? 'var(--accent-sage)' : 'var(--accent-terracotta)' }}
            >
              {feedback.ok ? '✓ 落位精准！' : '✗ 年份略有偏差，已为你归入正确位置：'}
              「{feedback.card.title}」= {feedback.card.yearLabel}
            </span>
            {PHILOSOPHER_MAP[feedback.card.philosopherId] && (
              <Link
                to={`/philosopher/${feedback.card.philosopherId}`}
                className="inline-flex items-center gap-1 font-medium text-[var(--accent-gold)] hover:underline"
              >
                关联：{PHILOSOPHER_MAP[feedback.card.philosopherId].name}
                <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>
          <p className="mt-1.5 text-xs text-[var(--text-secondary)]">{feedback.card.note}</p>
        </div>
      )}

      {/* Horizontal/Vertical Timeline with insertion slots */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-[var(--text-muted)]">
          文明时间轴（更早 ← 从上到下 → 更晚）
        </div>
        <div className="space-y-2">
          {Array.from({ length: timeline.length + 1 }).map((_, slotIdx) => {
            const card = timeline[slotIdx];
            return (
              <React.Fragment key={`slot-${slotIdx}`}>
                {status === 'playing' && (
                  <button
                    type="button"
                    onClick={() => handleInsert(slotIdx)}
                    className="w-full rounded-xl border border-dashed border-[var(--accent-gold)]/55 bg-[color-mix(in_srgb,var(--accent-gold)_6%,transparent)] py-2 text-xs font-medium text-[var(--accent-gold)] transition hover:border-[var(--accent-gold)] hover:bg-[color-mix(in_srgb,var(--accent-gold)_15%,transparent)]"
                  >
                    + 插入此处
                  </button>
                )}
                {card && (
                  <div className="card-editorial flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="font-serif-editorial w-16 shrink-0 text-sm font-bold text-[var(--accent-gold)]">
                        {card.yearLabel}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">{card.title}</div>
                        <div className="text-[11px] text-[var(--text-secondary)]">{card.note}</div>
                      </div>
                    </div>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                      style={{
                        backgroundColor: DOMAIN_BADGE(card.domain).bg,
                        color: DOMAIN_BADGE(card.domain).color,
                      }}
                    >
                      {DOMAIN_BADGE(card.domain).label}
                    </span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
