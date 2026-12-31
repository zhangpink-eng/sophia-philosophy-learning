import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpenText, ChevronDown, FlaskConical, Image as ImageIcon, Music2, Quote, Sparkles } from 'lucide-react';
import type { CulturalEcho } from '../../types/philosophy';
import { CULTURAL_DOMAIN_META } from '../../data/culturalEchoes';
import { ARTWORK_MAP } from '../../data/artworksCatalog';
import { PHILOSOPHER_MAP } from '../../data/philosophers';
import { EXPERIMENT_MAP } from '../../data/experiments';
import { CLASSIC_READING_MAP } from '../../data/classicReadings';
import { useStudy } from '../../context/StudyContext';
import { RichPhilosophyText } from '../reading/RichPhilosophyText';
import { ArtworkPreviewModal } from './ArtworkPreviewModal';

interface CulturalEchoCardProps {
  echo: CulturalEcho;
  defaultExpanded?: boolean;
  hidePhilosopherId?: string;
  compact?: boolean;
}

export const CulturalEchoCard: React.FC<CulturalEchoCardProps> = ({
  echo,
  defaultExpanded = false,
  hidePhilosopherId,
  compact = false,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [previewOpen, setPreviewOpen] = useState(false);
  const { customReadings } = useStudy();
  const meta = CULTURAL_DOMAIN_META[echo.domain];
  const artwork = echo.artworkId ? ARTWORK_MAP[echo.artworkId] : undefined;
  const isAudioArtwork = Boolean(artwork?.audioMotif);
  const echoKey = `${echo.domain}::${echo.title}`;
  const builtInReading = echo.relatedReadingId ? CLASSIC_READING_MAP[echo.relatedReadingId] : undefined;
  const customMatchedReading = !builtInReading
    ? customReadings.find((r) => r.sourceEchoKey === echoKey)
    : undefined;
  const linkedReading = builtInReading ?? customMatchedReading;
  const expandUrl = `/reader?${new URLSearchParams({
    expandTitle: echo.title,
    expandAuthor: echo.creatorOrYear.split('·')[0].trim(),
    expandAngle: echo.connection.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1').slice(0, 120),
    echoKey,
  }).toString()}`;

  const hasDetail = Boolean(
    echo.scene ||
      echo.philosophyToCulture ||
      echo.cultureToPhilosophy ||
      echo.quote ||
      echo.relatedExperimentId ||
      (echo.relatedPhilosopherIds && echo.relatedPhilosopherIds.length > 0),
  );

  const visiblePhilosophers = (echo.relatedPhilosopherIds ?? []).filter(
    (pid) => pid !== hidePhilosopherId && Boolean(PHILOSOPHER_MAP[pid]),
  );
  const experiment = echo.relatedExperimentId ? EXPERIMENT_MAP[echo.relatedExperimentId] : undefined;

  return (
    <div
      className={`rounded-xl border transition ${
        expanded
          ? 'border-[var(--accent-gold)]/55 bg-[var(--bg-surface)] shadow-sm'
          : 'border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
      } ${compact ? 'p-3.5' : 'p-4'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          <span
            className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{ backgroundColor: meta.bg, color: meta.color }}
          >
            {compact ? meta.short : meta.label}
          </span>
          <span className="truncate text-[10px] text-[var(--text-muted)]">
            {echo.creatorOrYear}
          </span>
        </div>
        {hasDetail && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent-gold)] transition hover:bg-[color-mix(in_srgb,var(--accent-gold)_12%,transparent)]"
            aria-expanded={expanded}
          >
            {expanded ? '收起' : '精讲'}
            <ChevronDown
              className={`h-3 w-3 transition-transform ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => hasDetail && setExpanded((v) => !v)}
        className={`mt-2 block w-full text-left ${hasDetail ? 'cursor-pointer' : 'cursor-default'}`}
      >
        <div className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
          {echo.title}
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
          <RichPhilosophyText text={echo.connection} />
        </p>
      </button>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        {artwork && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPreviewOpen(true);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-sage)]/35 bg-[color-mix(in_srgb,var(--accent-sage)_10%,var(--bg-surface))] px-2 py-1 text-[10px] font-semibold text-[var(--accent-sage)] transition hover:border-[var(--accent-sage)]"
          >
            {isAudioArtwork ? <Music2 className="h-3 w-3" /> : <ImageIcon className="h-3 w-3" />}
            {isAudioArtwork ? `试听：${artwork.title.split('《')[0].slice(0, 6)}动机` : `预览：${artwork.title}`}
          </button>
        )}
        {linkedReading ? (
          <Link
            to={`/reader/${linkedReading.id}`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-gold)]/45 bg-[color-mix(in_srgb,var(--accent-gold)_11%,var(--bg-surface))] px-2 py-1 text-[10px] font-semibold text-[var(--accent-gold)] transition hover:border-[var(--accent-gold)]"
          >
            <BookOpenText className="h-3 w-3" />
            {builtInReading ? '进入原著细读' : '查看已生成细读'}
          </Link>
        ) : (
          <Link
            to={expandUrl}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2 py-1 text-[10px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
          >
            <Sparkles className="h-3 w-3" /> 拓展为细读
          </Link>
        )}
      </div>

      {expanded && hasDetail && (
        <div className="animate-fade-up mt-3.5 space-y-3 border-t border-[var(--border-color)] pt-3.5 text-xs">
          {echo.scene && (
            <div className="rounded-lg bg-[var(--bg-page)]/80 p-3">
              <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                现场与典故
              </div>
              <p className="leading-relaxed text-[var(--text-primary)]">
                <RichPhilosophyText text={echo.scene} />
              </p>
            </div>
          )}

          {(echo.philosophyToCulture || echo.cultureToPhilosophy) && (
            <div
              className={`grid gap-2.5 ${
                echo.philosophyToCulture && echo.cultureToPhilosophy ? 'sm:grid-cols-2' : ''
              }`}
            >
              {echo.philosophyToCulture && (
                <div className="rounded-lg border border-[var(--accent-ultramarine)]/25 bg-[color-mix(in_srgb,var(--accent-ultramarine)_7%,var(--bg-surface))] p-3">
                  <div className="mb-1 flex items-center gap-1 text-[10px] font-semibold text-[var(--accent-ultramarine)]">
                    <Sparkles className="h-3 w-3" /> 哲学 → 文明
                  </div>
                  <p className="leading-relaxed text-[var(--text-secondary)]">
                    <RichPhilosophyText text={echo.philosophyToCulture} />
                  </p>
                </div>
              )}
              {echo.cultureToPhilosophy && (
                <div className="rounded-lg border border-[var(--accent-terracotta)]/25 bg-[color-mix(in_srgb,var(--accent-terracotta)_7%,var(--bg-surface))] p-3">
                  <div className="mb-1 flex items-center gap-1 text-[10px] font-semibold text-[var(--accent-terracotta)]">
                    <Sparkles className="h-3 w-3" /> 文明 → 哲学
                  </div>
                  <p className="leading-relaxed text-[var(--text-secondary)]">
                    <RichPhilosophyText text={echo.cultureToPhilosophy} />
                  </p>
                </div>
              )}
            </div>
          )}

          {echo.quote && (
            <blockquote className="flex items-start gap-2 border-l-2 border-[var(--accent-gold)] pl-3 font-serif-editorial text-xs italic leading-relaxed text-[var(--text-primary)]">
              <Quote className="mt-0.5 h-3 w-3 shrink-0 text-[var(--accent-gold)]" />
              <span>“{echo.quote}”</span>
            </blockquote>
          )}

          {echo.recommendedChapter && (
            <div className="rounded-lg border border-[var(--accent-gold)]/25 bg-[color-mix(in_srgb,var(--accent-gold)_7%,var(--bg-surface))] px-3 py-2 text-[11px] text-[var(--text-primary)]">
              <span className="font-semibold text-[var(--accent-gold)]">章节导引：</span>
              {echo.recommendedChapter}
            </div>
          )}

          {(visiblePhilosophers.length > 0 || experiment || artwork) && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {artwork && (
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-sage)]/45 bg-[color-mix(in_srgb,var(--accent-sage)_12%,var(--bg-surface))] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-sage)] transition hover:border-[var(--accent-sage)]"
                >
                  {isAudioArtwork ? <Music2 className="h-3 w-3" /> : <ImageIcon className="h-3 w-3" />}
                  {isAudioArtwork ? '试听声乐动机' : '预览艺术作品'}
                </button>
              )}
              {visiblePhilosophers.map((pid) => {
                const p = PHILOSOPHER_MAP[pid];
                return (
                  <Link
                    key={pid}
                    to={`/philosopher/${pid}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                  >
                    {p.name.split('（')[0]} <ArrowRight className="h-2.5 w-2.5" />
                  </Link>
                );
              })}
              {experiment && (
                <Link
                  to={`/experiments/${experiment.id}`}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-terracotta)]/35 bg-[color-mix(in_srgb,var(--accent-terracotta)_9%,var(--bg-surface))] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-terracotta)] transition hover:border-[var(--accent-terracotta)]"
                >
                  <FlaskConical className="h-2.5 w-2.5" /> {experiment.title}
                </Link>
              )}
            </div>
          )}
        </div>
      )}

      {previewOpen && artwork && (
        <ArtworkPreviewModal
          artworkId={artwork.id}
          onClose={() => setPreviewOpen(false)}
        />
      )}
    </div>
  );
};
