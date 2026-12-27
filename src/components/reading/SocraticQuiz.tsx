import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, Sparkles } from 'lucide-react';
import type { QuizQuestion } from '../../types/philosophy';
import { PHILOSOPHER_MAP } from '../../data/philosophers';
import { useStudy } from '../../context/StudyContext';

interface Props {
  questions: QuizQuestion[];
  currentPhilosopherId: string;
}

export const SocraticQuiz: React.FC<Props> = ({ questions, currentPhilosopherId }) => {
  const { solvedQuizzes, markQuizSolved } = useStudy();
  const [selectedMap, setSelectedMap] = useState<Record<string, string>>({});

  if (questions.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--accent-sage)_15%,transparent)] text-[var(--accent-sage)]">
          <HelpCircle className="h-4 w-4" />
        </span>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-sage)]">
            Socratic Check · 情景思辨小测
          </div>
          <h2 className="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
            用今天的生活场景检验理解
          </h2>
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((q) => {
          const pickedId = selectedMap[q.id];
          const pickedOpt = q.options.find((o) => o.id === pickedId);
          const alreadySolved = solvedQuizzes.includes(q.id);
          const owner = PHILOSOPHER_MAP[q.philosopherId];
          const isEraShared = q.philosopherId !== currentPhilosopherId && owner;

          return (
            <div key={q.id} className="card-editorial space-y-4 rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[var(--text-muted)]">
                  {isEraShared ? `本时代关联思辨 · ${owner.name}` : '本篇专属情景检验'}
                </span>
                {alreadySolved && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[color-mix(in_srgb,var(--accent-sage)_15%,transparent)] px-2.5 py-0.5 font-semibold text-[var(--accent-sage)]">
                    <CheckCircle2 className="h-3.5 w-3.5" /> 已通关
                  </span>
                )}
              </div>

              <div className="subtle-surface rounded-xl p-4 text-sm leading-relaxed text-[var(--text-primary)]">
                {q.scenario}
              </div>

              <h3 className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                {q.question}
              </h3>

              <div className="space-y-2.5">
                {q.options.map((opt) => {
                  const isPicked = pickedId === opt.id;
                  const showRight = isPicked && opt.isCorrect;
                  const showWrong = isPicked && !opt.isCorrect;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setSelectedMap((m) => ({ ...m, [q.id]: opt.id }));
                        if (opt.isCorrect) markQuizSolved(q.id);
                      }}
                      className="w-full rounded-xl border px-4 py-3 text-left text-sm leading-relaxed transition"
                      style={{
                        backgroundColor: showRight
                          ? 'color-mix(in srgb, var(--accent-sage) 14%, var(--bg-surface))'
                          : showWrong
                            ? 'color-mix(in srgb, var(--accent-terracotta) 12%, var(--bg-surface))'
                            : 'var(--bg-page)',
                        borderColor: showRight
                          ? 'var(--accent-sage)'
                          : showWrong
                            ? 'var(--accent-terracotta)'
                            : 'var(--border-color)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {pickedOpt && (
                <div
                  className="animate-fade-up rounded-xl border p-4 text-sm leading-relaxed"
                  style={{
                    backgroundColor: pickedOpt.isCorrect
                      ? 'color-mix(in srgb, var(--accent-sage) 10%, var(--bg-surface))'
                      : 'color-mix(in srgb, var(--accent-gold) 12%, var(--bg-surface))',
                    borderColor: pickedOpt.isCorrect
                      ? 'color-mix(in srgb, var(--accent-sage) 35%, transparent)'
                      : 'color-mix(in srgb, var(--accent-gold) 38%, transparent)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-semibold"
                      style={{ color: pickedOpt.isCorrect ? 'var(--accent-sage)' : 'var(--accent-gold)' }}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {pickedOpt.isCorrect ? '思辨精准！' : '苏格拉底反问提示（再试一次）'}
                    </span>
                    {!pickedOpt.isCorrect && (
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedMap((m) => {
                            const next = { ...m };
                            delete next[q.id];
                            return next;
                          })
                        }
                        className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <RotateCcw className="h-3 w-3" /> 重选
                      </button>
                    )}
                  </div>
                  <p className="mt-1.5 text-[var(--text-primary)]">{pickedOpt.hint}</p>
                  {pickedOpt.isCorrect && (
                    <p className="mt-2 border-t border-[var(--border-color)] pt-2 text-xs text-[var(--text-secondary)]">
                      <strong>核心洞见：</strong>{q.takeaway}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
