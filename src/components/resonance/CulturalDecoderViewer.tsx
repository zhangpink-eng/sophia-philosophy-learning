import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  FlaskConical,
  GitCompareArrows,
  Image as ImageIcon,
  Landmark,
  Music2,
  Quote,
  Sparkles,
} from 'lucide-react';
import type { CulturalDecoderCase } from '../../types/philosophy';
import { CULTURAL_DOMAIN_META } from '../../data/culturalEchoes';
import { ARTWORK_MAP } from '../../data/artworksCatalog';
import { PHILOSOPHER_MAP } from '../../data/philosophers';
import { EXPERIMENT_MAP } from '../../data/experiments';
import { CLASSIC_READING_MAP } from '../../data/classicReadings';
import { RichPhilosophyText } from '../reading/RichPhilosophyText';
import { ArtworkPreviewModal } from './ArtworkPreviewModal';
import { GeoMigrationMap } from './GeoMigrationMap';

interface CulturalDecoderViewerProps {
  decoder: CulturalDecoderCase;
}

export const CulturalDecoderViewer: React.FC<CulturalDecoderViewerProps> = ({ decoder }) => {
  const [layerIdx, setLayerIdx] = useState(0);
  const [previewId, setPreviewId] = useState<string | null>(null);

  useEffect(() => {
    setLayerIdx(0);
    setPreviewId(null);
  }, [decoder.id]);

  const meta = CULTURAL_DOMAIN_META[decoder.domain];
  const layer = decoder.layers[layerIdx] ?? decoder.layers[0];
  const philosopher = PHILOSOPHER_MAP[layer.philosopherId];
  const artwork = layer.artworkId ? ARTWORK_MAP[layer.artworkId] : undefined;
  const experiment = layer.relatedExperimentId
    ? EXPERIMENT_MAP[layer.relatedExperimentId]
    : undefined;
  const linkedReading = decoder.relatedReadingId
    ? CLASSIC_READING_MAP[decoder.relatedReadingId]
    : undefined;

  return (
    <div className="card-editorial space-y-6 rounded-3xl p-6 sm:p-8">
      {/* Header */}
      <div className="border-b border-[var(--border-color)] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className="rounded-full px-2.5 py-0.5 font-semibold"
              style={{ backgroundColor: meta.bg, color: meta.color }}
            >
              跨界解码 · {meta.label}
            </span>
            <span className="text-[var(--text-muted)]">{decoder.eraLabel}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {linkedReading && (
              <Link
                to={`/reader/${linkedReading.id}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-gold)]/55 bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] px-3 py-1 text-xs font-semibold text-[var(--accent-gold)] transition hover:border-[var(--accent-gold)]"
              >
                <BookOpenText className="h-3.5 w-3.5" /> 进入关联原著细读
              </Link>
            )}
            {decoder.compareIds && decoder.compareIds.length >= 2 && (
              <Link
                to={`/compare?ids=${decoder.compareIds.join(',')}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-ultramarine)]/40 bg-[color-mix(in_srgb,var(--accent-ultramarine)_9%,var(--bg-surface))] px-3 py-1 text-xs font-medium text-[var(--accent-ultramarine)] transition hover:border-[var(--accent-ultramarine)]"
              >
                <GitCompareArrows className="h-3.5 w-3.5" /> 横向对比这 {decoder.compareIds.length} 位哲学家
              </Link>
            )}
          </div>
        </div>

        <h2 className="font-serif-editorial mt-3 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          {decoder.title}
        </h2>
        <p className="mt-1 text-sm font-medium text-[var(--accent-gold)]">{decoder.subtitle}</p>
        <p className="prose-philosophy mt-3 text-sm sm:text-base">
          <RichPhilosophyText text={decoder.overview} />
        </p>
      </div>

      {/* Interactive Mediterranean-European-Atlantic Migration Map */}
      {decoder.id === 'geo-philosophy-migration' && (
        <GeoMigrationMap activeLayerIdx={layerIdx} onSelectLayer={setLayerIdx} />
      )}

      {/* Interactive Layer Switcher */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            切换哲学解码透镜（{layerIdx + 1} / {decoder.layers.length}）
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={layerIdx === 0}
              onClick={() => setLayerIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1 text-xs text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] disabled:opacity-45"
            >
              <ArrowLeft className="h-3 w-3" /> 上一镜
            </button>
            <button
              type="button"
              disabled={layerIdx === decoder.layers.length - 1}
              onClick={() => setLayerIdx((i) => Math.min(decoder.layers.length - 1, i + 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1 text-xs text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] disabled:opacity-45"
            >
              下一镜 <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {decoder.layers.map((item, i) => {
            const p = PHILOSOPHER_MAP[item.philosopherId];
            const active = i === layerIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLayerIdx(i)}
                className={`rounded-xl border p-3 text-left transition ${
                  active
                    ? 'border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_13%,var(--bg-surface))]'
                    : 'border-[var(--border-color)] bg-[var(--bg-page)]/70 hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="text-[10px] font-bold text-[var(--accent-gold)]">
                  0{i + 1} · {p?.name.split('（')[0]}
                </div>
                <div className="mt-1 line-clamp-2 text-xs font-semibold text-[var(--text-primary)]">
                  {item.philosophicalLens}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Layer Split View */}
        <div key={layer.id} className="animate-fade-up grid gap-4 lg:grid-cols-12">
          <div className="subtle-surface flex flex-col justify-between rounded-2xl p-5 lg:col-span-5">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                名场面 / 历史切面
              </div>
              <h3 className="font-serif-editorial mt-2 text-lg font-bold text-[var(--text-primary)]">
                {layer.sceneTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {layer.sceneDetail}
              </p>
            </div>
            {layer.keyQuote && (
              <blockquote className="mt-4 flex items-start gap-2 border-l-2 border-[var(--accent-gold)] pl-3 font-serif-editorial text-xs italic leading-relaxed text-[var(--text-primary)]">
                <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" />
                <span>“{layer.keyQuote}”</span>
              </blockquote>
            )}
            {artwork && (
              <button
                type="button"
                onClick={() => setPreviewId(artwork.id)}
                className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-xl border border-[var(--accent-sage)]/45 bg-[color-mix(in_srgb,var(--accent-sage)_12%,var(--bg-surface))] px-3.5 py-2 text-xs font-semibold text-[var(--accent-sage)] transition hover:border-[var(--accent-sage)]"
              >
                {artwork.audioMotif ? <Music2 className="h-3.5 w-3.5" /> : <ImageIcon className="h-3.5 w-3.5" />}
                {artwork.audioMotif ? `试听声乐动机：${artwork.title}` : `预览艺术作品：${artwork.title}`}
              </button>
            )}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[var(--accent-gold)]/35 bg-[var(--bg-page)]/65 p-5 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
                  <Sparkles className="h-3.5 w-3.5" /> 哲学解码：{layer.philosophicalLens}
                </span>
                {philosopher && (
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {philosopher.years} · {philosopher.school}
                  </span>
                )}
              </div>
              <p className="prose-philosophy mt-3 text-sm sm:text-[15px]">
                <RichPhilosophyText text={layer.analysis} />
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border-color)] pt-4">
              {philosopher && (
                <Link
                  to={`/philosopher/${philosopher.id}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-terracotta)] px-3.5 py-2 text-xs font-semibold text-white transition hover:opacity-92"
                >
                  精读「{philosopher.name.split('（')[0]}」 <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
              {experiment && (
                <Link
                  to={`/experiments/${experiment.id}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-terracotta)]/40 bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-terracotta)] transition hover:border-[var(--accent-terracotta)]"
                >
                  <FlaskConical className="h-3.5 w-3.5" /> 去做实验：{experiment.title}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Synthesis Reflection */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--accent-plum)]/30 bg-[color-mix(in_srgb,var(--accent-plum)_7%,var(--bg-surface))] p-5">
        <div className="max-w-2xl">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-plum)]">
            延伸思辨追问
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
            <RichPhilosophyText text={decoder.synthesisQuestion} />
          </p>
        </div>
        <Link
          to="/agora"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--accent-gold)]/55 bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--accent-gold)] transition hover:border-[var(--accent-gold)]"
        >
          <Landmark className="h-3.5 w-3.5" /> 去雅典广场展开思辨
        </Link>
      </div>

      <ArtworkPreviewModal artworkId={previewId} onClose={() => setPreviewId(null)} />
    </div>
  );
};
