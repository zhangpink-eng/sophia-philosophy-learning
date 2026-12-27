import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import type { ThoughtExperiment } from '../../types/philosophy';
import { PHILOSOPHER_MAP } from '../../data/philosophers';
import { useStudy } from '../../context/StudyContext';
import { RichPhilosophyText } from '../reading/RichPhilosophyText';

interface Props {
  experiment: ThoughtExperiment;
}

export const ExperimentRunner: React.FC<Props> = ({ experiment }) => {
  const { recordExperimentResult } = useStudy();
  const [stepIdx, setStepIdx] = useState(0);
  const [chosenOptionId, setChosenOptionId] = useState<string | null>(null);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const currentStep = experiment.steps[stepIdx];
  const chosenOption = currentStep?.options.find((o) => o.id === chosenOptionId) ?? null;

  const winningProfile = useMemo(() => {
    if (!finished) return null;
    let best = experiment.profiles[0];
    let bestScore = -1;
    experiment.profiles.forEach((p) => {
      const sc = scores[p.id] ?? 0;
      if (sc > bestScore) {
        bestScore = sc;
        best = p;
      }
    });
    return best;
  }, [experiment.profiles, finished, scores]);

  const handleSelect = (optionId: string) => {
    if (chosenOptionId) return;
    setChosenOptionId(optionId);
  };

  const handleNext = () => {
    if (!chosenOption) return;
    const nextScores: Record<string, number> = { ...scores };
    Object.entries(chosenOption.scores).forEach(([k, v]) => {
      nextScores[k] = (nextScores[k] ?? 0) + v;
    });
    setScores(nextScores);

    if (stepIdx + 1 >= experiment.steps.length) {
      setFinished(true);
      let bestId = experiment.profiles[0].id;
      let max = -1;
      experiment.profiles.forEach((p) => {
        const sc = nextScores[p.id] ?? 0;
        if (sc > max) {
          max = sc;
          bestId = p.id;
        }
      });
      recordExperimentResult(experiment.id, bestId);
    } else {
      setStepIdx((i) => i + 1);
      setChosenOptionId(null);
    }
  };

  const restart = () => {
    setStepIdx(0);
    setChosenOptionId(null);
    setScores({});
    setFinished(false);
  };

  if (finished && winningProfile) {
    return (
      <div className="card-editorial animate-fade-up space-y-6 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-color)] pb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--accent-sage)_15%,transparent)] px-3 py-1 text-xs font-semibold text-[var(--accent-sage)]">
              <CheckCircle2 className="h-3.5 w-3.5" /> 思想实验完成 · 立场诊断
            </span>
            <h3 className="font-serif-editorial mt-3 text-2xl font-bold text-[var(--text-primary)]">
              {winningProfile.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--accent-gold)]">
              最契合流派：{winningProfile.school}
            </p>
          </div>
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 重新推演
          </button>
        </div>

        <p className="prose-philosophy">{winningProfile.summary}</p>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--accent-sage)]/30 bg-[color-mix(in_srgb,var(--accent-sage)_8%,var(--bg-surface))] p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-sage)]">
              <Sparkles className="h-3.5 w-3.5" /> 这一立场的思想力量
            </div>
            <ul className="mt-2 space-y-1.5 text-sm text-[var(--text-primary)]">
              {winningProfile.strengths.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--accent-terracotta)]/30 bg-[color-mix(in_srgb,var(--accent-terracotta)_8%,var(--bg-surface))] p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-terracotta)]">
              <AlertTriangle className="h-3.5 w-3.5" /> 经典反例冲击
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
              {winningProfile.counterexample}
            </p>
          </div>
        </div>

        <div className="subtle-surface rounded-xl p-4">
          <div className="text-xs font-semibold text-[var(--accent-gold)]">带回生活的终极追问</div>
          <p className="font-serif-editorial mt-1.5 text-base leading-relaxed text-[var(--text-primary)]">
            {winningProfile.reflectionQuestion}
          </p>
        </div>

        <div className="border-t border-[var(--border-color)] pt-5">
          <div className="text-xs font-semibold text-[var(--text-muted)]">继续深入研读对应哲学家</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {winningProfile.philosopherIds.map((pid) => {
              const p = PHILOSOPHER_MAP[pid];
              if (!p) return null;
              return (
                <Link
                  key={pid}
                  to={`/philosopher/${pid}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                >
                  {p.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card-editorial animate-fade-up space-y-6 rounded-2xl p-6 sm:p-8">
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--accent-gold)]">{currentStep.stageLabel}</span>
          <span>
            第 {stepIdx + 1} / {experiment.steps.length} 步
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--border-color)]">
          <div
            className="h-full rounded-full bg-[var(--accent-gold)] transition-all duration-300"
            style={{ width: `${((stepIdx + (chosenOptionId ? 1 : 0.35)) / experiment.steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Scenario */}
      <div className="subtle-surface rounded-2xl p-5">
        <p className="prose-philosophy text-[var(--text-primary)]">
          <RichPhilosophyText text={currentStep.scenario} />
        </p>
      </div>

      <h3 className="font-serif-editorial text-xl font-bold text-[var(--text-primary)]">
        {currentStep.question}
      </h3>

      {/* Options */}
      <div className="space-y-3">
        {currentStep.options.map((opt) => {
          const isPicked = chosenOptionId === opt.id;
          const locked = Boolean(chosenOptionId) && !isPicked;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              disabled={Boolean(chosenOptionId)}
              className="w-full rounded-xl border p-4 text-left transition"
              style={{
                backgroundColor: isPicked
                  ? 'color-mix(in srgb, var(--accent-gold) 14%, var(--bg-surface))'
                  : 'var(--bg-page)',
                borderColor: isPicked ? 'var(--accent-gold)' : 'var(--border-color)',
                opacity: locked ? 0.55 : 1,
              }}
            >
              <div className="text-sm font-semibold text-[var(--text-primary)]">{opt.label}</div>
              <div className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {opt.description}
              </div>
            </button>
          );
        })}
      </div>

      {/* Instant philosophical feedback */}
      {chosenOption && (
        <div className="animate-fade-up rounded-xl border border-[var(--accent-ultramarine)]/30 bg-[color-mix(in_srgb,var(--accent-ultramarine)_9%,var(--bg-surface))] p-4">
          <div className="text-xs font-semibold text-[var(--accent-ultramarine)]">哲学即时剖析</div>
          <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
            <RichPhilosophyText text={chosenOption.feedback} />
          </p>
          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-terracotta)] px-5 py-2 text-sm font-medium text-white transition hover:opacity-90"
            >
              {stepIdx + 1 >= experiment.steps.length ? '查看立场诊断报告' : '进入下一幕'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
