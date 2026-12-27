import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Bookmark, Search } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossary';
import { ERA_MAP, ERAS } from '../data/eras';
import { PHILOSOPHER_MAP } from '../data/philosophers';
import type { TermLanguage } from '../types/philosophy';
import { useStudy } from '../context/StudyContext';

const LANGS: (TermLanguage | '全部')[] = ['全部', '古希腊语', '拉丁语', '德语', '法语', '英语'];

export const GlossaryPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [lang, setLang] = useState<TermLanguage | '全部'>('全部');
  const [eraFilter, setEraFilter] = useState<string>('all');
  const { bookmarkedTerms, toggleTermBookmark } = useStudy();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((t) => {
      if (lang !== '全部' && t.language !== lang) return false;
      if (eraFilter !== 'all' && t.eraId !== eraFilter) return false;
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        t.original.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q) ||
        t.etymology.toLowerCase().includes(q)
      );
    });
  }, [eraFilter, lang, query]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)]">
          Multilingual Lexicon · 词源与释义
        </div>
        <h1 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          多语种哲学核心术语词典（{GLOSSARY_TERMS.length} 条）
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
          涵盖古希腊语、拉丁语、德语、法语与英语原词。看懂词源，晦涩概念往往瞬间变得清澈透明。
        </p>
      </div>

      {/* Filters */}
      <div className="card-editorial space-y-4 rounded-2xl p-5">
        <div className="flex items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2.5">
          <Search className="h-4 w-4 text-[var(--accent-gold)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索中文词条、原文字母或释义（如 逻各斯、Dasein、Aufhebung、先验）…"
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]">
              清空
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className="rounded-full border px-3 py-1 text-xs font-medium transition"
                style={{
                  backgroundColor: lang === l ? 'color-mix(in srgb, var(--accent-gold) 16%, var(--bg-surface))' : 'var(--bg-surface)',
                  borderColor: lang === l ? 'var(--accent-gold)' : 'var(--border-color)',
                  color: lang === l ? 'var(--accent-gold)' : 'var(--text-secondary)',
                }}
              >
                {l}
              </button>
            ))}
          </div>

          <select
            value={eraFilter}
            onChange={(e) => setEraFilter(e.target.value)}
            className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--text-primary)] focus:outline-none"
            aria-label="按时代筛选"
          >
            <option value="all">全部时代</option>
            {ERAS.map((e) => (
              <option key={e.id} value={e.id}>
                {e.roman}. {e.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="text-xs text-[var(--text-muted)]">当前匹配 {filtered.length} 个词条</div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((t) => {
          const saved = bookmarkedTerms.includes(t.id);
          const era = ERA_MAP[t.eraId];
          return (
            <div key={t.id} className="card-editorial flex flex-col rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_15%,transparent)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-gold)]">
                      {t.language}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)]">{era.roman}. {era.title}</span>
                  </div>
                  <h2 className="font-serif-editorial mt-2 text-xl font-bold text-[var(--text-primary)]">
                    {t.term}
                  </h2>
                  <p className="text-xs italic text-[var(--accent-gold)]">
                    {t.original}
                    {t.pronunciation ? ` · /${t.pronunciation}/` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleTermBookmark(t.id)}
                  className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                  title={saved ? '取消收藏' : '收藏术语'}
                >
                  <Bookmark
                    className="h-4 w-4"
                    fill={saved ? 'var(--accent-gold)' : 'none'}
                    color={saved ? 'var(--accent-gold)' : 'currentColor'}
                  />
                </button>
              </div>

              <div className="subtle-surface mt-3 rounded-xl px-3 py-2 text-xs text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">词源：</strong>{t.etymology}
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-primary)]">
                {t.definition}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {t.context}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-color)] pt-3">
                {t.relatedPhilosopherIds.map((pid) => {
                  const p = PHILOSOPHER_MAP[pid];
                  return p ? (
                    <Link
                      key={pid}
                      to={`/philosopher/${pid}`}
                      className="rounded-full border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                    >
                      {p.name}
                    </Link>
                  ) : null;
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
