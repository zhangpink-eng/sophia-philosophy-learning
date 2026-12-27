import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, HelpCircle, RotateCcw, Shuffle, Trophy } from 'lucide-react';
import { DEDUCE_QUESTIONS } from '../../data/gamesData';
import { PHILOSOPHERS, PHILOSOPHER_MAP } from '../../data/philosophers';
import { useStudy } from '../../context/StudyContext';

function pickDailyId(): string {
  const now = new Date();
  const key = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  return PHILOSOPHERS[key % PHILOSOPHERS.length].id;
}

export const PhilosopherDeduceGame: React.FC = () => {
  const { recordGameResult } = useStudy();
  const [mode, setMode] = useState<'daily' | 'random'>('daily');
  const [secretId, setSecretId] = useState<string>(() => pickDailyId());
  const [asked, setAsked] = useState<{ qId: string; label: string; answer: boolean }[]>([]);
  const [wrongGuesses, setWrongGuesses] = useState<string[]>([]);
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const maxQuestions = 6;
  const secret = PHILOSOPHER_MAP[secretId];

  const eliminatedIds = useMemo(() => {
    const out = new Set<string>(wrongGuesses);
    asked.forEach((a) => {
      const q = DEDUCE_QUESTIONS.find((x) => x.id === a.qId);
      if (!q) return;
      PHILOSOPHERS.forEach((p) => {
        if (q.test(p) !== a.answer) out.add(p.id);
      });
    });
    return out;
  }, [asked, wrongGuesses]);

  const remainingCount = PHILOSOPHERS.length - eliminatedIds.size;

  const startNew = (nextMode: 'daily' | 'random') => {
    setMode(nextMode);
    setSecretId(
      nextMode === 'daily'
        ? pickDailyId()
        : PHILOSOPHERS[Math.floor(Math.random() * PHILOSOPHERS.length)].id,
    );
    setAsked([]);
    setWrongGuesses([]);
    setStatus('playing');
  };

  const handleAsk = (qId: string) => {
    if (status !== 'playing' || asked.length >= maxQuestions || asked.some((a) => a.qId === qId)) return;
    const q = DEDUCE_QUESTIONS.find((x) => x.id === qId);
    if (!q || !secret) return;
    setAsked((prev) => [...prev, { qId, label: q.label, answer: q.test(secret) }]);
  };

  const handleGuess = (pid: string) => {
    if (status !== 'playing' || eliminatedIds.has(pid)) return;
    if (pid === secretId) {
      setStatus('won');
      recordGameResult({ game: 'deduce', score: Math.max(1, maxQuestions - asked.length + 1) });
    } else {
      const nextWrong = [...wrongGuesses, pid];
      setWrongGuesses(nextWrong);
      if (nextWrong.length >= 3) {
        setStatus('lost');
        recordGameResult({ game: 'deduce', score: 0 });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="card-editorial flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => startNew('daily')}
            className="inline-flex items-center gap-1 rounded-full border px-3 py-1 font-medium transition"
            style={{
              backgroundColor: mode === 'daily' ? 'color-mix(in srgb, var(--accent-gold) 16%, var(--bg-surface))' : 'var(--bg-page)',
              borderColor: mode === 'daily' ? 'var(--accent-gold)' : 'var(--border-color)',
              color: mode === 'daily' ? 'var(--accent-gold)' : 'var(--text-secondary)',
            }}
          >
            <Calendar className="h-3.5 w-3.5" /> 每日一哲
          </button>
          <button
            type="button"
            onClick={() => startNew('random')}
            className="inline-flex items-center gap-1 rounded-full border px-3 py-1 font-medium transition"
            style={{
              backgroundColor: mode === 'random' ? 'color-mix(in srgb, var(--accent-ultramarine) 15%, var(--bg-surface))' : 'var(--bg-page)',
              borderColor: mode === 'random' ? 'var(--accent-ultramarine)' : 'var(--border-color)',
              color: mode === 'random' ? 'var(--accent-ultramarine)' : 'var(--text-secondary)',
            }}
          >
            <Shuffle className="h-3.5 w-3.5" /> 随机新局
          </button>
          <span className="ml-2 text-[var(--text-secondary)]">
            已提问 <strong>{asked.length}/{maxQuestions}</strong> · 剩余候选 <strong>{remainingCount}</strong> 位 · 剩余猜错机会 <strong>{3 - wrongGuesses.length}</strong>
          </span>
        </div>
        <button
          type="button"
          onClick={() => startNew(mode)}
          className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--accent-gold)]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> 重置
        </button>
      </div>

      {status !== 'playing' && secret && (
        <div className="card-editorial animate-fade-up space-y-3 rounded-3xl p-6 text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--accent-gold)_16%,transparent)] text-[var(--accent-gold)]">
            <Trophy className="h-6 w-6" />
          </div>
          <h3 className="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
            {status === 'won' ? `锁定成功！正是「${secret.name}」` : `揭晓答案：其实是「${secret.name}」`}
          </h3>
          <p className="text-sm text-[var(--text-secondary)]">
            {secret.years} · {secret.school} —— “{secret.oneLineQuestion}”
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            <Link
              to={`/philosopher/${secret.id}`}
              className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-2 text-xs font-semibold hover:border-[var(--accent-gold)]"
            >
              精读 {secret.name} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => startNew('random')}
              className="inline-flex items-center gap-1 rounded-xl bg-[var(--accent-terracotta)] px-4 py-2 text-xs font-semibold text-white"
            >
              <Shuffle className="h-3.5 w-3.5" /> 再猜一位
            </button>
          </div>
        </div>
      )}

      {/* Asked history */}
      {asked.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {asked.map((a) => (
            <span
              key={a.qId}
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
              style={{
                backgroundColor: a.answer
                  ? 'color-mix(in srgb, var(--accent-sage) 13%, var(--bg-surface))'
                  : 'color-mix(in srgb, var(--accent-terracotta) 11%, var(--bg-surface))',
                borderColor: a.answer ? 'var(--accent-sage)' : 'var(--accent-terracotta)',
                color: a.answer ? 'var(--accent-sage)' : 'var(--accent-terracotta)',
              }}
            >
              <strong>{a.answer ? '是' : '否'}</strong> · {a.label}
            </span>
          ))}
        </div>
      )}

      {/* Question palette */}
      {status === 'playing' && (
        <div className="card-editorial space-y-3 rounded-2xl p-5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
            <HelpCircle className="h-3.5 w-3.5" /> 第一步：选择一个特征问题（最多 6 问）
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {DEDUCE_QUESTIONS.map((q) => {
              const used = asked.some((a) => a.qId === q.id);
              const disabled = used || asked.length >= maxQuestions;
              return (
                <button
                  key={q.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleAsk(q.id)}
                  className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-left text-xs text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] disabled:opacity-40"
                >
                  {q.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 49 Candidates Board */}
      <div className="card-editorial space-y-3 rounded-2xl p-5">
        <div className="text-xs font-semibold text-[var(--text-muted)]">
          第二步：随时点击未淘汰的哲学家名牌指认真身（共有 3 次猜错机会）
        </div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-7">
          {PHILOSOPHERS.map((p) => {
            const elim = eliminatedIds.has(p.id);
            const isWin = status !== 'playing' && p.id === secretId;
            return (
              <button
                key={p.id}
                type="button"
                disabled={elim || status !== 'playing'}
                onClick={() => handleGuess(p.id)}
                className="rounded-lg border px-2 py-2 text-center text-xs font-medium transition hover:border-[var(--accent-gold)] disabled:cursor-default"
                style={{
                  backgroundColor: isWin
                    ? 'var(--accent-gold)'
                    : elim
                      ? 'var(--bg-subtle)'
                      : 'var(--bg-page)',
                  borderColor: isWin ? 'var(--accent-gold)' : 'var(--border-color)',
                  color: isWin ? '#fff' : elim ? 'var(--text-muted)' : 'var(--text-primary)',
                  opacity: elim && !isWin ? 0.35 : 1,
                  textDecoration: elim && !isWin ? 'line-through' : 'none',
                }}
                title={`${p.name} (${p.years})`}
              >
                {p.name.split('（')[0].replace(/^.*·/, '')}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
