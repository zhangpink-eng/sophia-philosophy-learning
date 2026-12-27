import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  Music2,
  Play,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { ARTWORK_MAP } from '../../data/artworksCatalog';
import { PHILOSOPHER_MAP } from '../../data/philosophers';
import { playVocalMotif, stopVocalMotif } from '../../services/vocalAudioEngine';
import { RichPhilosophyText } from '../reading/RichPhilosophyText';
import type { ArtworkEntry } from '../../types/philosophy';

interface Props {
  artworkId: string | null;
  onClose: () => void;
}

const KIND_LABELS: Record<ArtworkEntry['kind'], string> = {
  painting: '绘画',
  sculpture: '雕塑',
  architecture: '建筑',
  vocal: '声乐 / 歌剧',
  music: '古典音乐',
  conceptual: '现代观念艺术',
};

const MuseumFallbackArtwork: React.FC<{ artwork: ArtworkEntry }> = ({ artwork }) => {
  const [c1, c2, c3] = artwork.palette;
  return (
    <svg
      viewBox="0 0 640 360"
      className="h-full w-full"
      role="img"
      aria-label={`${artwork.title} 构图示意`}
    >
      <defs>
        <linearGradient id={`bg-${artwork.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c3} />
          <stop offset="55%" stopColor={c2} />
          <stop offset="100%" stopColor={c1} stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill={`url(#bg-${artwork.id})`} />
      <rect x="28" y="28" width="584" height="304" rx="18" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
      {artwork.id === 'picasso-cubism' && (
        <g opacity="0.72">
          <polygon points="150,70 290,90 250,270 110,240" fill={c1} />
          <polygon points="290,90 420,60 390,260 250,270" fill={c2} stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
          <polygon points="420,60 530,115 490,290 390,260" fill="#E8CFB8" opacity="0.65" />
          <circle cx="235" cy="145" r="14" fill="rgba(255,255,255,0.7)" />
          <polygon points="340,130 370,175 315,180" fill={c3} opacity="0.85" />
        </g>
      )}
      {artwork.id === 'duchamp-fountain' && (
        <g opacity="0.82">
          <path d="M220 95 C220 55, 420 55, 420 95 L405 240 C395 285, 245 285, 235 240 Z" fill="rgba(245,244,238,0.88)" />
          <ellipse cx="320" cy="115" rx="68" ry="26" fill="rgba(53,52,48,0.38)" />
          <text x="200" y="278" fill="#1C1A17" fontSize="18" fontFamily="serif" fontStyle="italic">R. Mutt 1917</text>
        </g>
      )}
      {artwork.id === 'warhol-brillo' && (
        <g opacity="0.9">
          <rect x="190" y="88" width="260" height="190" rx="8" fill={c3} stroke="rgba(255,255,255,0.4)" />
          <path d="M190 155 Q320 120 450 155 L450 215 Q320 185 190 215 Z" fill={c1} />
          <text x="320" y="195" textAnchor="middle" fill="#fff" fontSize="34" fontWeight="700" fontFamily="sans-serif">Brillo</text>
          <text x="320" y="248" textAnchor="middle" fill={c2} fontSize="13" fontWeight="600" letterSpacing="3">SOAP PADS · 1964</text>
        </g>
      )}
      <text x="320" y="312" textAnchor="middle" fill="rgba(255,255,255,0.82)" fontSize="13" fontFamily="serif">
        {artwork.title} · {artwork.year}
      </text>
    </svg>
  );
};

export const ArtworkPreviewModal: React.FC<Props> = ({ artworkId, onClose }) => {
  const artwork = artworkId ? ARTWORK_MAP[artworkId] : undefined;
  const [imgFailed, setImgFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [activeNoteIdx, setActiveNoteIdx] = useState<number | null>(null);
  const [activeCue, setActiveCue] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setImgFailed(false);
    setPlaying(false);
    setActiveNoteIdx(null);
    setActiveCue(null);
    setProgress(0);
    stopVocalMotif();
    return () => {
      stopVocalMotif();
    };
  }, [artworkId]);

  useEffect(() => {
    if (!artworkId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [artworkId, onClose]);

  if (!artwork) return null;

  const isAudio = Boolean(artwork.audioMotif);
  const showPhoto = Boolean(artwork.imageUrl) && !imgFailed;

  const handleTogglePlay = () => {
    if (!artwork.audioMotif) return;
    if (playing) {
      stopVocalMotif();
      setPlaying(false);
      setActiveNoteIdx(null);
      setActiveCue(null);
      setProgress(0);
      return;
    }
    const ok = playVocalMotif(artwork.audioMotif, {
      onStep: (idx, label, prog) => {
        setActiveNoteIdx(idx);
        setActiveCue(label ?? null);
        setProgress(prog);
      },
      onEnd: () => {
        setPlaying(false);
        setActiveNoteIdx(null);
        setProgress(1);
      },
    });
    if (ok) {
      setPlaying(true);
      setProgress(0.02);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`作品鉴赏：${artwork.title}`}
    >
      <div
        className="card-editorial animate-fade-up flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl"
        style={{ boxShadow: 'var(--shadow-popover)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-color)] px-6 py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-[color-mix(in_srgb,var(--accent-sage)_16%,transparent)] px-2.5 py-0.5 font-semibold text-[var(--accent-sage)]">
                {isAudio ? <Music2 className="h-3 w-3" /> : <ImageIcon className="h-3 w-3" />}
                {KIND_LABELS[artwork.kind]}
              </span>
              <span className="text-[var(--text-muted)]">{artwork.year}</span>
              {artwork.licenseNote === 'reference-only' && (
                <span className="rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]">
                  现代版权保护 · 构图示意
                </span>
              )}
              {artwork.licenseNote === 'audio-motif' && (
                <span className="rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_16%,transparent)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-gold)]">
                  Web Audio 离线动机试听
                </span>
              )}
            </div>
            <h2 className="font-serif-editorial mt-2 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              {artwork.title}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
              {artwork.creator} · <span className="italic text-[var(--text-muted)]">{artwork.originalTitle}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            aria-label="关闭作品预览"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
          {/* Media Showcase Stage */}
          {isAudio && artwork.audioMotif ? (
            <div
              className="relative overflow-hidden px-6 py-7 text-white sm:px-8"
              style={{
                background: `linear-gradient(135deg, ${artwork.palette[2]} 0%, ${artwork.palette[1]} 65%, ${artwork.palette[0]} 100%)`,
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/80">
                    <Volume2 className="h-3.5 w-3.5" /> {artwork.audioMotif.keySignature} · {artwork.audioMotif.tempoLabel}
                  </div>
                  <div className="font-serif-editorial mt-1.5 text-lg font-bold">
                    {artwork.audioMotif.motifTitle}
                  </div>
                  <p className="mt-1 max-w-xl text-xs leading-relaxed text-white/85">
                    {artwork.audioMotif.caption}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-white/95 px-5 py-3 text-sm font-bold text-[#1D1B18] shadow-md transition hover:bg-white"
                >
                  {playing ? (
                    <>
                      <Square className="h-4 w-4 text-[var(--accent-terracotta)]" /> 停止试听
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 text-[var(--accent-sage)]" /> 试听声乐动机
                    </>
                  )}
                </button>
              </div>

              {/* Synchronized note ribbon */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {artwork.audioMotif.notes.map((n, idx) => {
                  const active = activeNoteIdx === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-lg px-2.5 py-1.5 text-[11px] transition"
                      style={{
                        backgroundColor: active ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.14)',
                        color: active ? '#1C1A17' : 'rgba(255,255,255,0.88)',
                        fontWeight: active ? 700 : 500,
                      }}
                    >
                      {n.label || (n.freqs.length === 0 ? '休止' : `音 ${idx + 1}`)}
                    </div>
                  );
                })}
              </div>

              {/* Progress bar */}
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-white transition-all duration-300"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>

              {activeCue && (
                <div className="mt-2 text-xs font-medium text-white/95">
                  正在演奏：{activeCue}
                </div>
              )}
            </div>
          ) : (
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1D1B18]">
              {showPhoto ? (
                <img
                  src={artwork.imageUrl}
                  alt={artwork.title}
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-contain"
                  loading="eager"
                />
              ) : (
                <MuseumFallbackArtwork artwork={artwork} />
              )}
            </div>
          )}

          {/* Museum placard & philosophical insights */}
          <div className="space-y-5 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
              <div className="flex flex-wrap items-center gap-3">
                <span><strong>材质/编制：</strong>{artwork.medium}</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-gold)]" /> {artwork.location}
                </span>
              </div>
              <a
                href={artwork.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--accent-ultramarine)] hover:underline"
              >
                {artwork.referenceLabel} <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <p className="prose-philosophy text-sm text-[var(--text-primary)]">{artwork.summary}</p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="subtle-surface rounded-2xl p-4">
                <div className="text-[11px] font-semibold text-[var(--accent-sage)]">
                  {isAudio ? '听点指南' : '构图与细看焦点'}
                </div>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {artwork.visualHighlights.map((h) => (
                    <li key={h} className="flex items-start gap-1.5">
                      <span className="mt-0.5 text-[var(--accent-sage)]">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[var(--accent-gold)]/35 bg-[color-mix(in_srgb,var(--accent-gold)_8%,var(--bg-surface))] p-4">
                <div className="text-[11px] font-semibold text-[var(--accent-gold)]">
                  哲学共振注脚
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-primary)]">
                  <RichPhilosophyText text={artwork.philosophyNote} />
                </p>
              </div>
            </div>

            {artwork.philosopherIds.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-color)] pt-4">
                <span className="text-[11px] font-medium text-[var(--text-muted)]">关联哲学家：</span>
                {artwork.philosopherIds.map((pid) => {
                  const p = PHILOSOPHER_MAP[pid];
                  if (!p) return null;
                  return (
                    <Link
                      key={pid}
                      to={`/philosopher/${pid}`}
                      onClick={onClose}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                    >
                      {p.name.split('（')[0]} <ArrowRight className="h-3 w-3" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
