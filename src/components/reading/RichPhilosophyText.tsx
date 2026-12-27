import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookOpen, X } from 'lucide-react';
import { GLOSSARY_MAP } from '../../data/glossary';
import { PHILOSOPHER_MAP } from '../../data/philosophers';
import { useStudy } from '../../context/StudyContext';

interface TermButtonProps {
  termId: string;
  label: string;
}

const TermInlineButton: React.FC<TermButtonProps> = ({ termId, label }) => {
  const term = GLOSSARY_MAP[termId];
  const { bookmarkedTerms, toggleTermBookmark } = useStudy();
  const [open, setOpen] = useState(false);

  if (!term) return <span>{label}</span>;

  const isSaved = bookmarkedTerms.includes(term.id);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="term-inline mx-0.5 inline align-baseline text-left"
        title={`点击查看术语：${term.term} (${term.original})`}
      >
        {label}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`术语释义：${term.term}`}
        >
          <div
            className="card-editorial animate-fade-up w-full max-w-md rounded-2xl p-5"
            style={{ boxShadow: 'var(--shadow-popover)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_16%,transparent)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent-gold)]">
                    <BookOpen className="h-3 w-3" /> {term.language}
                  </span>
                </div>
                <h4 className="font-serif-editorial mt-2 text-xl font-bold text-[var(--text-primary)]">
                  {term.term}
                </h4>
                <p className="mt-0.5 text-sm italic text-[var(--accent-gold)]">
                  {term.original}
                  {term.pronunciation ? ` · /${term.pronunciation}/` : ''}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => toggleTermBookmark(term.id)}
                  className="rounded-lg p-1.5 text-[var(--text-secondary)] transition hover:bg-[var(--bg-subtle)]"
                  title={isSaved ? '取消收藏术语' : '收藏术语'}
                >
                  <Bookmark
                    className="h-4 w-4"
                    fill={isSaved ? 'var(--accent-gold)' : 'none'}
                    color={isSaved ? 'var(--accent-gold)' : 'currentColor'}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 text-[var(--text-secondary)] transition hover:bg-[var(--bg-subtle)]"
                  aria-label="关闭术语释义卡"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              <div className="subtle-surface rounded-xl p-3">
                <span className="text-xs font-semibold text-[var(--text-muted)]">词源拆解：</span>
                <span className="text-[var(--text-primary)]">{term.etymology}</span>
              </div>
              <p className="text-[var(--text-primary)]">{term.definition}</p>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <strong>语境提示：</strong>{term.context}
              </p>
            </div>

            {term.relatedPhilosopherIds.length > 0 && (
              <div className="mt-4 border-t border-[var(--border-color)] pt-3">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">关联哲学家</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {term.relatedPhilosopherIds.map((pid) => {
                    const p = PHILOSOPHER_MAP[pid];
                    if (!p) return null;
                    return (
                      <Link
                        key={pid}
                        to={`/philosopher/${pid}`}
                        onClick={() => setOpen(false)}
                        className="rounded-full border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                      >
                        {p.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-4 flex justify-end">
              <Link
                to={`/glossary?q=${encodeURIComponent(term.term)}`}
                onClick={() => setOpen(false)}
                className="text-xs font-medium text-[var(--accent-gold)] hover:underline"
              >
                在术语词典中查看 →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

/**
 * Renders prose containing **bold** and [[term-id|Display Text]] inline glossary tokens.
 */
export const RichPhilosophyText: React.FC<{ text: string; className?: string }> = ({
  text,
  className,
}) => {
  const tokens = text.split(/(\[\[[^[\]]+\]\]|\*\*[^*]+\*\*)/g);
  return (
    <span className={className}>
      {tokens.map((tok, i) => {
        if (tok.startsWith('[[') && tok.endsWith(']]')) {
          const inner = tok.slice(2, -2);
          const [termId, label] = inner.split('|');
          return <TermInlineButton key={i} termId={termId.trim()} label={(label ?? termId).trim()} />;
        }
        if (tok.startsWith('**') && tok.endsWith('**')) {
          return (
            <strong key={i} className="font-semibold text-[var(--text-primary)]">
              {tok.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={i}>{tok}</React.Fragment>;
      })}
    </span>
  );
};
