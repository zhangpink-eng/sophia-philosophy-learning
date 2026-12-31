import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, FlaskConical, ShieldAlert } from 'lucide-react';
import { EXPERIMENT_MAP, THOUGHT_EXPERIMENTS } from '../data/experiments';
import { ARGUMENT_SANDBOX_CASES } from '../data/argumentSandbox';
import { PHILOSOPHER_MAP } from '../data/philosophers';
import { useStudy } from '../context/StudyContext';
import { ExperimentRunner } from '../components/experiments/ExperimentRunner';
import { ArgumentSandbox } from '../components/experiments/ArgumentSandbox';
import { RichPhilosophyText } from '../components/reading/RichPhilosophyText';

interface ExperimentsPageProps {
  defaultMode?: 'experiments' | 'sandbox';
}

export const ExperimentsPage: React.FC<ExperimentsPageProps> = ({ defaultMode = 'experiments' }) => {
  const { expId } = useParams<{ expId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { experimentResults } = useStudy();

  const paramMode = searchParams.get('mode');
  const resolvedInitial: 'experiments' | 'sandbox' =
    paramMode === 'sandbox' ? 'sandbox' : paramMode === 'experiments' ? 'experiments' : defaultMode;
  const [mode, setMode] = useState<'experiments' | 'sandbox'>(resolvedInitial);

  useEffect(() => {
    const m = searchParams.get('mode');
    if (m === 'sandbox' || m === 'experiments') {
      setMode(m);
    } else {
      setMode(defaultMode);
    }
  }, [defaultMode, searchParams]);

  const switchMode = (next: 'experiments' | 'sandbox') => {
    setMode(next);
    setSearchParams(next === 'sandbox' ? { mode: 'sandbox' } : {}, { replace: true });
  };

  if (expId) {
    const exp = EXPERIMENT_MAP[expId];
    if (!exp) {
      return (
        <div className="mx-auto max-w-4xl px-4 py-20 text-center">
          <h1 className="font-serif-editorial text-2xl font-bold">未找到该思想实验</h1>
          <Link to="/experiments" className="mt-4 inline-block text-sm text-[var(--accent-gold)] hover:underline">
            返回思想实验工坊
          </Link>
        </div>
      );
    }

    return (
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6">
        <Link
          to="/experiments"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> 返回全部 10 场思想实验
        </Link>

        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-[color-mix(in_srgb,var(--accent-terracotta)_14%,transparent)] px-3 py-0.5 font-semibold text-[var(--accent-terracotta)]">
              {exp.category}
            </span>
            <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[var(--text-secondary)]">
              难度：{exp.difficulty}
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" /> 约 {exp.estimatedMinutes} 分钟
            </span>
          </div>
          <h1 className="font-serif-editorial text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {exp.title}
          </h1>
          <p className="text-sm italic text-[var(--text-muted)]">{exp.englishTitle}</p>
          <p className="prose-philosophy max-w-3xl text-sm sm:text-base text-[var(--text-secondary)]">
            <RichPhilosophyText text={exp.intro} />
          </p>
        </header>

        <ExperimentRunner key={exp.id} experiment={exp} />

        <div className="subtle-surface flex flex-wrap items-center gap-2 rounded-2xl p-4 text-xs">
          <span className="text-[var(--text-muted)]">关联哲学家：</span>
          {exp.relatedPhilosopherIds.map((pid) => {
            const p = PHILOSOPHER_MAP[pid];
            return p ? (
              <Link
                key={pid}
                to={`/philosopher/${pid}`}
                className="rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1 font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              >
                {p.name}
              </Link>
            ) : null;
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-terracotta)]">
            <FlaskConical className="h-4 w-4" /> Thought Lab & Argument Sandbox · V5.5
          </div>
          <h1 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {mode === 'sandbox' ? '交互式哲学论证拆弹沙盒' : '交互式思想实验工坊（10 场）'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            {mode === 'sandbox'
              ? '抽掉任意前提看结论如何多米诺级联崩塌，再注入后世哲学补丁观察抢救机制与新代价——把西方哲学的逻辑骨架变成可上手拆解的力学模型。'
              : '思想实验是哲学的“大脑实验室”。在多步两难抉择与反例变体的压力测试中，看清你直觉背后隐藏着哪位哲学家的基因。'}
          </p>
        </div>

        <div className="inline-flex rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-1 text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => switchMode('experiments')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-semibold transition ${
              mode === 'experiments'
                ? 'bg-[var(--accent-terracotta)] text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <FlaskConical className="h-4 w-4" /> 思想实验（{THOUGHT_EXPERIMENTS.length}）
          </button>
          <button
            type="button"
            onClick={() => switchMode('sandbox')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-semibold transition ${
              mode === 'sandbox'
                ? 'bg-[var(--accent-gold)] text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <ShieldAlert className="h-4 w-4" /> 论证拆弹沙盒（{ARGUMENT_SANDBOX_CASES.length}）
          </button>
        </div>
      </div>

      {mode === 'sandbox' ? (
        <ArgumentSandbox />
      ) : (
      <div className="grid gap-5 md:grid-cols-2">
        {THOUGHT_EXPERIMENTS.map((exp, idx) => {
          const record = experimentResults[exp.id];
          const matchedProfile = record
            ? exp.profiles.find((p) => p.id === record.profileId)
            : null;
          return (
            <Link
              key={exp.id}
              to={`/experiments/${exp.id}`}
              className="card-editorial group flex flex-col rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[var(--accent-terracotta)]/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[var(--accent-terracotta)]">
                  实验 {String(idx + 1).padStart(2, '0')} · {exp.category}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[var(--text-muted)]">{exp.difficulty} · {exp.estimatedMinutes} min</span>
                  {matchedProfile && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[color-mix(in_srgb,var(--accent-sage)_16%,transparent)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-sage)]">
                      <CheckCircle2 className="h-3 w-3" /> 已完成
                    </span>
                  )}
                </div>
              </div>

              <h2 className="font-serif-editorial mt-3 text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                {exp.title}
              </h2>
              <p className="text-xs italic text-[var(--text-muted)]">{exp.englishTitle}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                {exp.hook}
              </p>

              {matchedProfile && (
                <div className="mt-3 rounded-lg bg-[var(--bg-subtle)] px-3 py-1.5 text-xs text-[var(--accent-sage)]">
                  上次诊断：{matchedProfile.title}
                </div>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-color)] pt-3">
                {exp.relatedPhilosopherIds.map((pid) => {
                  const p = PHILOSOPHER_MAP[pid];
                  return p ? (
                    <span key={pid} className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                      {p.name}
                    </span>
                  ) : null;
                })}
              </div>
            </Link>
          );
        })}
      </div>
      )}
    </div>
  );
};
