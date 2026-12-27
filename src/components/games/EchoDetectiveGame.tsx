import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lightbulb, RotateCcw, Trophy } from 'lucide-react';
import { DETECTIVE_CASES } from '../../data/gamesData';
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

const SCORE_BY_HINTS = [100, 75, 50, 30];

export const EchoDetectiveGame: React.FC = () => {
  const { recordGameResult } = useStudy();
  const [roundSeed, setRoundSeed] = useState(0);

  const cases = useMemo(() => {
    void roundSeed;
    return shuffle(DETECTIVE_CASES).slice(0, 5);
  }, [roundSeed]);

  const [idx, setIdx] = useState(0);
  const [hintsShown, setHintsShown] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [totalScore, setTotalScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = cases[idx];
  const options = useMemo(() => {
    if (!current) return [];
    return shuffle([current.answerId, ...current.distractorIds]);
  }, [current]);

  const restart = () => {
    setRoundSeed((s) => s + 1);
    setIdx(0);
    setHintsShown(0);
    setPickedId(null);
    setTotalScore(0);
    setFinished(false);
  };

  const handlePick = (pid: string) => {
    if (pickedId || !current) return;
    setPickedId(pid);
    if (pid === current.answerId) {
      setTotalScore((s) => s + SCORE_BY_HINTS[hintsShown]);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= cases.length) {
      setFinished(true);
      recordGameResult({ game: 'detective', score: totalScore });
    } else {
      setIdx((i) => i + 1);
      setHintsShown(0);
      setPickedId(null);
    }
  };

  if (finished) {
    return (
      <div className="card-editorial animate-fade-up space-y-4 rounded-3xl p-8 text-center">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--accent-gold)_16%,transparent)] text-[var(--accent-gold)]">
          <Trophy className="h-7 w-7" />
        </div>
        <h3 className="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
          结案报告：总分 {totalScore} / 500
        </h3>
        <p className="text-sm text-[var(--text-secondary)]">
          {totalScore >= 350
            ? '惊人的跨界直觉！已解锁「时空大侦探」徽章！'
            : '再多看几部电影、多翻几篇跨界回响，下次必能拿下 350+ 解锁徽章！'}
        </p>
        <button
          type="button"
          onClick={restart}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-terracotta)] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <RotateCcw className="h-4 w-4" /> 再侦破 5 宗谜案
        </button>
      </div>
    );
  }

  const domainMeta = CULTURAL_DOMAIN_META[current.domain];
  const isRight = pickedId === current.answerId;

  return (
    <div className="space-y-5">
      <div className="card-editorial flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-bold text-[var(--accent-gold)]">
            案件 {idx + 1} / {cases.length}
          </span>
          <span className="text-[var(--text-secondary)]">当前总分：{totalScore}</span>
          <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[var(--text-muted)]">
            本题可得：{SCORE_BY_HINTS[hintsShown]} 分
          </span>
        </div>
        <button
          type="button"
          onClick={restart}
          className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent-gold)]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> 换一组案卷
        </button>
      </div>

      <div className="card-editorial animate-fade-up space-y-5 rounded-3xl p-6 sm:p-8">
        <div>
          <span
            className="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
            style={{ backgroundColor: domainMeta.bg, color: domainMeta.color }}
          >
            跨界线索 · {domainMeta.label}
          </span>
          <h3 className="font-serif-editorial mt-3 text-2xl font-bold text-[var(--text-primary)]">
            {current.clueTitle}
          </h3>
          <p className="prose-philosophy mt-3 text-sm sm:text-base">{current.clueText}</p>
        </div>

        {/* Progressive hints */}
        <div className="space-y-2">
          {current.hints.slice(0, hintsShown).map((h, i) => (
            <div
              key={i}
              className="subtle-surface animate-fade-up rounded-xl px-3.5 py-2 text-xs text-[var(--text-primary)]"
            >
              <strong className="text-[var(--accent-gold)]">线索 {i + 1}：</strong>{h}
            </div>
          ))}
          {!pickedId && hintsShown < 3 && (
            <button
              type="button"
              onClick={() => setHintsShown((n) => Math.min(3, n + 1))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-gold)]/45 bg-[color-mix(in_srgb,var(--accent-gold)_8%,var(--bg-surface))] px-3 py-1.5 text-xs font-medium text-[var(--accent-gold)]"
            >
              <Lightbulb className="h-3.5 w-3.5" /> 揭开第 {hintsShown + 1} 条提示（本题分值降至 {SCORE_BY_HINTS[hintsShown + 1]}）
            </button>
          )}
        </div>

        {/* Options */}
        <div className="grid gap-3 sm:grid-cols-2">
          {options.map((pid) => {
            const p = PHILOSOPHER_MAP[pid];
            if (!p) return null;
            const picked = pickedId === pid;
            const isAnswer = pid === current.answerId;
            let border = 'var(--border-color)';
            let bg = 'var(--bg-page)';
            if (pickedId) {
              if (isAnswer) {
                border = 'var(--accent-sage)';
                bg = 'color-mix(in srgb, var(--accent-sage) 15%, var(--bg-surface))';
              } else if (picked) {
                border = 'var(--accent-terracotta)';
                bg = 'color-mix(in srgb, var(--accent-terracotta) 12%, var(--bg-surface))';
              }
            }
            return (
              <button
                key={pid}
                type="button"
                disabled={Boolean(pickedId)}
                onClick={() => handlePick(pid)}
                className="rounded-xl border p-4 text-left transition hover:border-[var(--accent-gold)] disabled:cursor-default"
                style={{ borderColor: border, backgroundColor: bg }}
              >
                <div className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                  {p.name}
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  {p.years} · {p.school}
                </div>
              </button>
            );
          })}
        </div>

        {pickedId && (
          <div className="subtle-surface animate-fade-up space-y-3 rounded-2xl p-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong style={{ color: isRight ? 'var(--accent-sage)' : 'var(--accent-terracotta)' }}>
                {isRight
                  ? `✓ 破案成功！+${SCORE_BY_HINTS[hintsShown]} 分`
                  : `✗ 真身其实是：${PHILOSOPHER_MAP[current.answerId]?.name}`}
              </strong>
              <Link
                to={`/philosopher/${current.answerId}`}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-gold)] hover:underline"
              >
                进入精读 <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{current.explanation}</p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-terracotta)] px-4 py-2 text-xs font-semibold text-white"
              >
                {idx + 1 >= cases.length ? '查看结案报告' : '下一宗谜案'} <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
