import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { THEMES, THEME_MAP } from '../data/themes';
import { ERA_MAP } from '../data/eras';
import { PHILOSOPHER_MAP } from '../data/philosophers';

export const ThemesPage: React.FC = () => {
  const { themeId } = useParams<{ themeId: string }>();
  const activeTheme = themeId ? THEME_MAP[themeId as keyof typeof THEME_MAP] : THEMES[0];

  if (!activeTheme) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-serif-editorial text-2xl font-bold">未找到该专题</h1>
        <Link to="/themes" className="mt-4 inline-block text-sm text-[var(--accent-gold)] hover:underline">
          返回五大问题专题
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ultramarine)]">
          Thematic Tracks · 跨时代问题演进
        </div>
        <h1 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          五大永恒哲学问题专题
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          同一道根本追问在 2,600 年里不断改头换面。选择任一专题，沿着纵轴见证思想家们如何跨越时代展开辩论。
        </p>
      </div>

      {/* Theme tabs */}
      <div className="flex flex-wrap gap-2">
        {THEMES.map((t) => {
          const isAct = t.id === activeTheme.id;
          return (
            <Link
              key={t.id}
              to={`/themes/${t.id}`}
              className="rounded-xl border px-4 py-2 text-sm font-medium transition"
              style={{
                backgroundColor: isAct ? `color-mix(in srgb, ${t.accentVar} 14%, var(--bg-surface))` : 'var(--bg-surface)',
                borderColor: isAct ? t.accentVar : 'var(--border-color)',
                color: isAct ? t.accentVar : 'var(--text-secondary)',
              }}
            >
              {t.title}
            </Link>
          );
        })}
      </div>

      {/* Active Theme overview */}
      <section className="card-editorial rounded-3xl p-6 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: activeTheme.accentVar }}>
          <BookOpen className="h-4 w-4" /> {activeTheme.englishTitle}
        </div>
        <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-[var(--text-primary)]">
          {activeTheme.title}
        </h2>
        <blockquote
          className="mt-4 border-l-3 pl-4 font-serif-editorial text-lg font-medium text-[var(--text-primary)]"
          style={{ borderColor: activeTheme.accentVar }}
        >
          “{activeTheme.coreQuestion}”
        </blockquote>
        <p className="prose-philosophy mt-4 max-w-3xl text-sm sm:text-base">{activeTheme.summary}</p>
        <div className="subtle-surface mt-5 rounded-2xl p-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">为什么今天依然重要？</strong>
          {activeTheme.whyItMatters}
        </div>
      </section>

      {/* Chronological milestone spine */}
      <section className="relative space-y-5 pl-6 sm:pl-10">
        <div
          className="absolute left-2.5 top-3 bottom-3 w-0.5 sm:left-4"
          style={{ backgroundColor: `color-mix(in srgb, ${activeTheme.accentVar} 35%, var(--border-color))` }}
        />

        {activeTheme.milestones.map((m, idx) => {
          const p = PHILOSOPHER_MAP[m.philosopherId];
          const era = ERA_MAP[m.eraId];
          if (!p) return null;
          return (
            <div key={`${m.philosopherId}-${idx}`} className="relative">
              <span
                className="absolute -left-[22px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg-page)] sm:-left-[31px]"
                style={{ backgroundColor: activeTheme.accentVar }}
              />
              <Link
                to={`/philosopher/${p.id}`}
                className="card-editorial group block rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[var(--accent-gold)] sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold" style={{ color: activeTheme.accentVar }}>
                    {era.roman}. {era.title} · {p.years}
                  </span>
                  <span className="text-[var(--text-muted)]">{p.school}</span>
                </div>
                <h3 className="font-serif-editorial mt-2 text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                  {p.name} — {m.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-primary)]">
                  <strong>核心突破：</strong>{m.insight}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  <strong>范式转折：</strong>{m.shift}
                </p>
                <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-gold)]">
                  精读 {p.name} <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            </div>
          );
        })}
      </section>
    </div>
  );
};
