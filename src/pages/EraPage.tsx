import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Compass, Globe2, Sparkles } from 'lucide-react';
import { ERA_MAP, ERAS } from '../data/eras';
import { getPhilosophersByEra } from '../data/philosophers';
import { CULTURAL_DOMAIN_META, ERA_CULTURAL_RESONANCE } from '../data/culturalEchoes';
import { DAOSHU_BRIDGE_BY_ERA } from '../data/v5StudioData';
import { CulturalEchoCard } from '../components/resonance/CulturalEchoCard';
import type { CulturalDomain } from '../types/philosophy';
import { useStudy } from '../context/StudyContext';

const DOMAIN_ORDER: CulturalDomain[] = [
  'literature',
  'art',
  'history',
  'politics',
  'economy',
  'geography',
  'science',
  'religion',
];

export const EraPage: React.FC = () => {
  const { eraId } = useParams<{ eraId: string }>();
  const { completedPhilosophers } = useStudy();
  const [domainFilter, setDomainFilter] = useState<'all' | CulturalDomain>('all');

  const era = ERA_MAP[eraId as keyof typeof ERA_MAP];
  if (!era) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-serif-editorial text-2xl font-bold">未找到该历史时代</h1>
        <Link to="/" className="mt-4 inline-block text-sm text-[var(--accent-gold)] hover:underline">
          返回总览首页
        </Link>
      </div>
    );
  }

  const philosophers = getPhilosophersByEra(era.id);
  const eraIdx = ERAS.findIndex((e) => e.id === era.id);
  const prevEra = eraIdx > 0 ? ERAS[eraIdx - 1] : null;
  const nextEra = eraIdx < ERAS.length - 1 ? ERAS[eraIdx + 1] : null;
  const culturalPack = ERA_CULTURAL_RESONANCE[era.id];
  const availableDomains = culturalPack
    ? DOMAIN_ORDER.filter((d) => (culturalPack[d] ?? []).length > 0)
    : [];
  const visibleEchoes = culturalPack
    ? domainFilter === 'all'
      ? availableDomains.flatMap((d) => culturalPack[d] ?? [])
      : (culturalPack[domainFilter] ?? [])
    : [];

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-gold)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> 返回八大时代总览
        </Link>
      </div>

      {/* Era header card */}
      <section className="card-editorial rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="font-serif-editorial inline-flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-bold"
            style={{
              backgroundColor: `color-mix(in srgb, ${era.accentVar} 14%, transparent)`,
              color: era.accentVar,
            }}
          >
            {era.roman}
          </span>
          <div>
            <div className="text-xs font-semibold tracking-wider text-[var(--text-muted)]">
              {era.period}
            </div>
            <h1 className="font-serif-editorial text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              {era.title}
            </h1>
          </div>
        </div>

        <p className="mt-3 text-base font-medium" style={{ color: era.accentVar }}>
          {era.subtitle}
        </p>
        <p className="prose-philosophy mt-4 max-w-3xl">{era.summary}</p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="subtle-surface rounded-2xl p-5">
            <div className="text-xs font-semibold text-[var(--text-muted)]">历史与科学背景</div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">{era.background}</p>
          </div>
          <div className="subtle-surface rounded-2xl p-5">
            <div className="text-xs font-semibold" style={{ color: era.accentVar }}>
              核心思想范式跃迁
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">{era.paradigmShift}</p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-5">
          <div className="text-xs font-semibold text-[var(--accent-gold)]">本时代的核心追问</div>
          <ul className="mt-3 grid gap-2 text-sm text-[var(--text-primary)] sm:grid-cols-2">
            {era.coreQuestions.map((q) => (
              <li key={q} className="flex items-start gap-2">
                <span className="mt-0.5 text-[var(--accent-gold)]">•</span>
                <span>{q}</span>
              </li>
            ))}
          </ul>
        </div>

        {(culturalPack || era.easternParallel) && (
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {culturalPack && (
              <div className="subtle-surface rounded-2xl p-5 lg:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-ultramarine)]">
                      <Compass className="h-3.5 w-3.5" /> 文明共振 · 点击任意卡片展开双向精讲
                    </div>
                    <Link
                      to="/resonance"
                      className="text-[11px] font-medium text-[var(--accent-gold)] hover:underline"
                    >
                      文明共振馆 →
                    </Link>
                  </div>
                  <div className="flex flex-wrap items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setDomainFilter('all')}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
                        domainFilter === 'all'
                          ? 'bg-[var(--text-primary)] text-[var(--bg-page)]'
                          : 'border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
                      }`}
                    >
                      全部
                    </button>
                    {availableDomains.map((d) => {
                      const meta = CULTURAL_DOMAIN_META[d];
                      const active = domainFilter === d;
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDomainFilter(d)}
                          className="rounded-full px-2.5 py-0.5 text-[11px] font-medium transition"
                          style={
                            active
                              ? { backgroundColor: meta.color, color: '#fff' }
                              : {
                                  backgroundColor: meta.bg,
                                  color: meta.color,
                                  border: '1px solid var(--border-color)',
                                }
                          }
                        >
                          {meta.short}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="mt-3 grid items-start gap-3 sm:grid-cols-2">
                  {visibleEchoes.map((echo) => (
                    <CulturalEchoCard
                      key={`${echo.domain}-${echo.title}`}
                      echo={echo}
                      compact
                    />
                  ))}
                </div>
              </div>
            )}

            {era.easternParallel && (
              <div className="rounded-2xl border border-[var(--accent-gold)]/35 bg-[color-mix(in_srgb,var(--accent-gold)_9%,var(--bg-surface))] p-5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
                  <Globe2 className="h-3.5 w-3.5" /> 东西方同期对照
                </div>
                <div className="font-serif-editorial mt-2 text-base font-bold text-[var(--text-primary)]">
                  {era.easternParallel.title}
                </div>
                <div className="mt-1 text-[11px] font-medium text-[var(--accent-gold)]">
                  {era.easternParallel.thinkers}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {era.easternParallel.comparison}
                </p>
                {DAOSHU_BRIDGE_BY_ERA[era.id] && (
                  <a
                    href={DAOSHU_BRIDGE_BY_ERA[era.id].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 rounded-lg border border-[var(--accent-gold)]/45 bg-[var(--bg-surface)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--accent-gold)] transition hover:border-[var(--accent-gold)]"
                    title={DAOSHU_BRIDGE_BY_ERA[era.id].note}
                  >
                    去《道枢》对照研习：{DAOSHU_BRIDGE_BY_ERA[era.id].label}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
                {era.historicalEvents && era.historicalEvents.length > 0 && (
                  <div className="mt-4 border-t border-[var(--accent-gold)]/20 pt-3">
                    <div className="text-[10px] font-semibold text-[var(--text-muted)]">
                      关键历史锚点
                    </div>
                    <ul className="mt-1.5 space-y-1 text-[11px] text-[var(--text-secondary)]">
                      {era.historicalEvents.map((ev) => (
                        <li key={ev.title} className="flex items-baseline gap-1.5">
                          <span className="shrink-0 font-serif-editorial font-bold text-[var(--accent-gold)]">
                            {ev.year}
                          </span>
                          <span>{ev.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Philosopher cards */}
      <section>
        <h2 className="font-serif-editorial mb-5 text-2xl font-bold text-[var(--text-primary)]">
          本时代核心哲学家（{philosophers.length} 位）
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {philosophers.map((p, idx) => {
            const done = completedPhilosophers.includes(p.id);
            return (
              <Link
                key={p.id}
                to={`/philosopher/${p.id}`}
                className="card-editorial group flex flex-col rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[var(--accent-gold)]/70"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-serif-editorial text-sm font-bold text-[var(--text-muted)]">
                      0{idx + 1}
                    </span>
                    <span className="text-[var(--text-muted)]">{p.years} · {p.school}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {p.flagshipDiagramId && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_16%,transparent)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-gold)]">
                        <Sparkles className="h-3 w-3" /> 旗舰图解
                      </span>
                    )}
                    {done && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[color-mix(in_srgb,var(--accent-sage)_16%,transparent)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-sage)]">
                        <CheckCircle2 className="h-3 w-3" /> 已研读
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="font-serif-editorial mt-3 text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-terracotta)] transition-colors">
                  {p.name}{' '}
                  <span className="font-sans text-sm font-normal text-[var(--text-muted)]">
                    {p.foreignName}
                  </span>
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[var(--accent-gold)]">
                  “{p.oneLineQuestion}”
                </p>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {p.tagline}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-color)] pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((tag) => (
                      <span key={tag} className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-gold)]">
                    开始研读 <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Era prev / next */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-color)] pt-8">
        {prevEra ? (
          <Link
            to={`/era/${prevEra.id}`}
            className="card-editorial inline-flex items-center gap-3 rounded-xl px-5 py-3 text-sm transition hover:border-[var(--accent-gold)]"
          >
            <ArrowLeft className="h-4 w-4 text-[var(--text-muted)]" />
            <div>
              <div className="text-[11px] text-[var(--text-muted)]">上一时代</div>
              <div className="font-serif-editorial font-bold">{prevEra.roman}. {prevEra.title}</div>
            </div>
          </Link>
        ) : <div />}

        {nextEra && (
          <Link
            to={`/era/${nextEra.id}`}
            className="card-editorial inline-flex items-center gap-3 rounded-xl px-5 py-3 text-sm transition hover:border-[var(--accent-gold)]"
          >
            <div className="text-right">
              <div className="text-[11px] text-[var(--text-muted)]">下一时代</div>
              <div className="font-serif-editorial font-bold">{nextEra.roman}. {nextEra.title}</div>
            </div>
            <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
          </Link>
        )}
      </div>
    </div>
  );
};
