import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  Compass,
  FlaskConical,
  Globe2,
  Image as ImageIcon,
  Layers,
  Music2,
  Route as RouteIcon,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import type { CulturalDomain } from '../types/philosophy';
import { ERAS } from '../data/eras';
import { PHILOSOPHER_MAP } from '../data/philosophers';
import { GLOSSARY_MAP } from '../data/glossary';
import { EXPERIMENT_MAP } from '../data/experiments';
import { CLASSIC_READING_MAP } from '../data/classicReadings';
import { CULTURAL_DOMAIN_META, ERA_CULTURAL_RESONANCE } from '../data/culturalEchoes';
import { ARTWORK_MAP, ARTWORKS_CATALOG } from '../data/artworksCatalog';
import {
  CULTURAL_DECODERS,
  CULTURAL_DECODER_MAP,
  DOMAIN_EVOLUTION_TRACKS,
} from '../data/culturalResonanceDeep';
import { THEMATIC_PATHWAYS } from '../data/thematicPathways';
import { DAOSHU_BRIDGE_BY_ERA } from '../data/v5StudioData';
import { CulturalEchoCard } from '../components/resonance/CulturalEchoCard';
import { CulturalDecoderViewer } from '../components/resonance/CulturalDecoderViewer';
import { ArtworkPreviewModal } from '../components/resonance/ArtworkPreviewModal';
import { RichPhilosophyText } from '../components/reading/RichPhilosophyText';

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

type ResonanceTab = 'decoders' | 'pathways' | 'timeline' | 'tracks';

export const ResonancePage: React.FC = () => {
  const { decoderId } = useParams<{ decoderId: string }>();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<ResonanceTab>('decoders');
  const [selectedDecoderId, setSelectedDecoderId] = useState<string>(CULTURAL_DECODERS[0].id);
  const [selectedPathwayId, setSelectedPathwayId] = useState<string>(THEMATIC_PATHWAYS[0].id);
  const [timelineDomain, setTimelineDomain] = useState<'all' | CulturalDomain>('all');
  const [trackDomain, setTrackDomain] = useState<CulturalDomain>('literature');
  const [galleryPreviewId, setGalleryPreviewId] = useState<string | null>(null);

  useEffect(() => {
    if (decoderId && CULTURAL_DECODER_MAP[decoderId]) {
      setActiveTab('decoders');
      setSelectedDecoderId(decoderId);
    }
  }, [decoderId]);

  const activeDecoder = CULTURAL_DECODER_MAP[selectedDecoderId] ?? CULTURAL_DECODERS[0];
  const activePathway =
    THEMATIC_PATHWAYS.find((p) => p.id === selectedPathwayId) ?? THEMATIC_PATHWAYS[0];
  const activeTrack =
    DOMAIN_EVOLUTION_TRACKS.find((t) => t.domain === trackDomain) ?? DOMAIN_EVOLUTION_TRACKS[0];

  const handleSelectDecoder = (id: string) => {
    setSelectedDecoderId(id);
    navigate(`/resonance/${id}`, { replace: true });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      {/* Header */}
      <section className="card-editorial rounded-3xl p-6 sm:p-10">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-gold)]/40 bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] px-3 py-1 text-[11px] font-semibold text-[var(--accent-gold)]">
          <Sparkles className="h-3.5 w-3.5" /> V3.5 文明共振馆 · Cultural Resonance Pavilion
        </div>
        <h1 className="font-serif-editorial mt-4 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          哲学不是孤岛，而是文明共振的圆心
        </h1>
        <p className="prose-philosophy mt-3 max-w-3xl text-sm text-[var(--text-secondary)] sm:text-base">
          把<strong>文学、艺术、历史、科学、宗教</strong>彻底拉回哲学现场：既可逐层解码《雅典学院》《黑客帝国》《神曲》、杜尚《泉》与 AI 绘画等跨界杰作，也能沿六轨时间轴俯瞰八大时代的同频共振，或沿着单一领域纵览两千六百年的思想演化。
        </p>

        <div className="mt-6 flex flex-wrap gap-2 text-xs">
          {[
            '11 篇交互式跨界解码',
            '6 条跨时代母题路线',
            '10 部内置跨界原典细读',
            `${ARTWORKS_CATALOG.length} 件艺术与声乐可预览`,
            '8 域共振（含政/经/地按需嵌入）',
          ].map((pill) => (
            <span
              key={pill}
              className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1 font-medium text-[var(--text-secondary)]"
            >
              {pill}
            </span>
          ))}
        </div>

        {/* Mode Tabs */}
        <div className="mt-7 flex flex-wrap gap-2 border-t border-[var(--border-color)] pt-5">
          {[
            { id: 'decoders' as const, label: '跨界哲学解码', sub: '11 篇深度专题', icon: Layers },
            { id: 'pathways' as const, label: '母题探险路线', sub: '6 条跨界主线', icon: RouteIcon },
            { id: 'timeline' as const, label: '文明共振轴', sub: '哲·文·艺·史·政经地', icon: Compass },
            { id: 'tracks' as const, label: '五域演进长卷', sub: '2,600 年长线', icon: ScrollText },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-left text-xs transition sm:text-sm ${
                  active
                    ? 'border-[var(--accent-terracotta)] bg-[color-mix(in_srgb,var(--accent-terracotta)_12%,var(--bg-surface))] text-[var(--accent-terracotta)]'
                    : 'border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>
                  <span className="font-bold">{tab.label}</span>
                  <span className="ml-1.5 hidden text-[11px] opacity-75 sm:inline">{tab.sub}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Tab 1: Interactive Decoders */}
      {activeTab === 'decoders' && (
        <section className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CULTURAL_DECODERS.map((d) => {
              const meta = CULTURAL_DOMAIN_META[d.domain];
              const active = d.id === activeDecoder.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => handleSelectDecoder(d.id)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_11%,var(--bg-surface))] shadow-sm'
                      : 'border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[10px]">
                    <span
                      className="rounded-full px-2 py-0.5 font-semibold"
                      style={{ backgroundColor: meta.bg, color: meta.color }}
                    >
                      {meta.short} · {d.layers.length} 层解码
                    </span>
                    <span className="truncate text-[var(--text-muted)]">{d.eraLabel}</span>
                  </div>
                  <div className="font-serif-editorial mt-2 text-base font-bold text-[var(--text-primary)]">
                    {d.title}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">
                    {d.hook}
                  </p>
                </button>
              );
            })}
          </div>

          <CulturalDecoderViewer decoder={activeDecoder} />
        </section>
      )}

      {/* Tab 2: Cross-Era Thematic Pathways */}
      {activeTab === 'pathways' && (
        <section className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {THEMATIC_PATHWAYS.map((pw) => {
              const active = pw.id === activePathway.id;
              return (
                <button
                  key={pw.id}
                  type="button"
                  onClick={() => setSelectedPathwayId(pw.id)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'bg-[var(--bg-surface)] shadow-sm'
                      : 'border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                  }`}
                  style={
                    active
                      ? {
                          borderColor: pw.accentVar,
                          backgroundColor: `color-mix(in srgb, ${pw.accentVar} 10%, var(--bg-surface))`,
                        }
                      : undefined
                  }
                >
                  <div className="flex items-center justify-between gap-2 text-[10px]">
                    <span
                      className="rounded-full px-2 py-0.5 font-semibold"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${pw.accentVar} 15%, transparent)`,
                        color: pw.accentVar,
                      }}
                    >
                      {pw.stages.length} 站 · {pw.readingIds.length} 篇细读
                    </span>
                    <span className="text-[var(--text-muted)]">
                      {pw.experimentIds.length} 实验 · {pw.artworkIds.length} 艺作
                    </span>
                  </div>
                  <div className="font-serif-editorial mt-2 text-base font-bold text-[var(--text-primary)]">
                    {pw.title}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">
                    {pw.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="card-editorial space-y-6 rounded-3xl p-6 sm:p-8">
            <div className="border-b border-[var(--border-color)] pb-5">
              <div
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[11px] font-semibold"
                style={{
                  backgroundColor: `color-mix(in srgb, ${activePathway.accentVar} 14%, transparent)`,
                  color: activePathway.accentVar,
                }}
              >
                <RouteIcon className="h-3.5 w-3.5" /> 跨时代母题探险路线
              </div>
              <h2 className="font-serif-editorial mt-3 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {activePathway.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-[var(--accent-gold)]">
                核心母题：{activePathway.coreQuestion}
              </p>
            </div>

            {/* Stage Timeline */}
            <div className="relative space-y-4 pl-6 before:absolute before:bottom-3 before:left-2 before:top-3 before:w-px before:bg-[var(--border-strong)]">
              {activePathway.stages.map((st, idx) => {
                const reading = st.readingId ? CLASSIC_READING_MAP[st.readingId] : undefined;
                const thinker = st.philosopherId ? PHILOSOPHER_MAP[st.philosopherId] : undefined;
                const art = st.artworkId ? ARTWORK_MAP[st.artworkId] : undefined;
                return (
                  <div
                    key={`${activePathway.id}-st-${idx}`}
                    className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)]/75 p-4 sm:p-5"
                  >
                    <span
                      className="absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[var(--bg-page)]"
                      style={{ backgroundColor: activePathway.accentVar }}
                    />
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="font-serif-editorial font-bold text-[var(--text-muted)]">
                        第 0{idx + 1} 站
                      </span>
                      <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-medium text-[var(--text-secondary)]">
                        {st.eraLabel}
                      </span>
                    </div>
                    <h3 className="font-serif-editorial mt-2 text-lg font-bold text-[var(--text-primary)]">
                      {st.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {st.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs">
                      {reading && (
                        <Link
                          to={`/reader/${reading.id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-gold)]/45 bg-[color-mix(in_srgb,var(--accent-gold)_11%,var(--bg-surface))] px-2.5 py-1 font-semibold text-[var(--accent-gold)] hover:border-[var(--accent-gold)]"
                        >
                          <BookOpenText className="h-3 w-3" /> 细读：{reading.workTitle}
                        </Link>
                      )}
                      {thinker && (
                        <Link
                          to={`/philosopher/${thinker.id}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1 font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)]"
                        >
                          {thinker.name.split('（')[0]} <ArrowRight className="h-3 w-3" />
                        </Link>
                      )}
                      {art && (
                        <button
                          type="button"
                          onClick={() => setGalleryPreviewId(art.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-sage)]/40 bg-[color-mix(in_srgb,var(--accent-sage)_10%,var(--bg-surface))] px-2.5 py-1 font-medium text-[var(--accent-sage)] hover:border-[var(--accent-sage)]"
                        >
                          {art.audioMotif ? <Music2 className="h-3 w-3" /> : <ImageIcon className="h-3 w-3" />}
                          {art.title}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Linked Resources Footer */}
            <div className="grid gap-3 border-t border-[var(--border-color)] pt-5 md:grid-cols-3">
              <div className="subtle-surface rounded-2xl p-4">
                <div className="text-[11px] font-semibold text-[var(--accent-gold)]">
                  关联经典细读（{activePathway.readingIds.length}）
                </div>
                <div className="mt-2 flex flex-col gap-1.5 text-xs">
                  {activePathway.readingIds.map((rid) => {
                    const r = CLASSIC_READING_MAP[rid];
                    if (!r) return null;
                    return (
                      <Link
                        key={rid}
                        to={`/reader/${rid}`}
                        className="inline-flex items-center justify-between gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                      >
                        <span className="truncate">{r.workTitle}</span>
                        <span className="shrink-0 text-[10px] text-[var(--text-muted)]">
                          {r.category === 'resonance' ? '共振' : '哲学'}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="subtle-surface rounded-2xl p-4">
                <div className="text-[11px] font-semibold text-[var(--accent-terracotta)]">
                  关联思想实验与解码
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
                  {activePathway.experimentIds.map((eid) => {
                    const exp = EXPERIMENT_MAP[eid];
                    if (!exp) return null;
                    return (
                      <Link
                        key={eid}
                        to={`/experiments/${eid}`}
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-terracotta)]/35 bg-[var(--bg-surface)] px-2.5 py-1 font-medium text-[var(--accent-terracotta)] hover:border-[var(--accent-terracotta)]"
                      >
                        <FlaskConical className="h-3 w-3" /> {exp.title}
                      </Link>
                    );
                  })}
                  {activePathway.decoderIds.map((did) => {
                    const dec = CULTURAL_DECODER_MAP[did];
                    if (!dec) return null;
                    return (
                      <button
                        key={did}
                        type="button"
                        onClick={() => {
                          setActiveTab('decoders');
                          handleSelectDecoder(did);
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-gold)]/40 bg-[var(--bg-surface)] px-2.5 py-1 font-medium text-[var(--accent-gold)] hover:border-[var(--accent-gold)]"
                      >
                        <Layers className="h-3 w-3" /> {dec.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="subtle-surface rounded-2xl p-4">
                <div className="text-[11px] font-semibold text-[var(--accent-sage)]">
                  关联艺术与哲学家
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
                  {activePathway.artworkIds.map((aid) => {
                    const art = ARTWORK_MAP[aid];
                    if (!art) return null;
                    return (
                      <button
                        key={aid}
                        type="button"
                        onClick={() => setGalleryPreviewId(aid)}
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-sage)]/40 bg-[var(--bg-surface)] px-2.5 py-1 font-medium text-[var(--accent-sage)] hover:border-[var(--accent-sage)]"
                      >
                        {art.audioMotif ? <Music2 className="h-3 w-3" /> : <ImageIcon className="h-3 w-3" />}
                        {art.title}
                      </button>
                    );
                  })}
                  {activePathway.philosopherIds.map((pid) => {
                    const p = PHILOSOPHER_MAP[pid];
                    if (!p) return null;
                    return (
                      <Link
                        key={pid}
                        to={`/philosopher/${pid}`}
                        className="rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1 font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)]"
                      >
                        {p.name.split('（')[0]}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tab 3: Five-Track Resonance Timeline */}
      {activeTab === 'timeline' && (
        <section className="space-y-6">
          <div className="card-editorial flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
            <div className="text-xs font-medium text-[var(--text-secondary)]">
              点击任意共振卡片即可展开<strong>双向因果精讲、原句摘录与术语浮窗</strong>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setTimelineDomain('all')}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  timelineDomain === 'all'
                    ? 'bg-[var(--text-primary)] text-[var(--bg-page)]'
                    : 'border border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]'
                }`}
              >
                全部八域
              </button>
              {DOMAIN_ORDER.map((d) => {
                const meta = CULTURAL_DOMAIN_META[d];
                const active = timelineDomain === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setTimelineDomain(d)}
                    className="rounded-full px-3 py-1 text-xs font-medium transition"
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
                    {meta.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            {ERAS.map((era) => {
              const pack = ERA_CULTURAL_RESONANCE[era.id];
              const echoes = pack
                ? timelineDomain === 'all'
                  ? DOMAIN_ORDER.flatMap((d) => pack[d] ?? [])
                  : (pack[timelineDomain] ?? [])
                : [];
              return (
                <div key={era.id} className="card-editorial rounded-3xl p-5 sm:p-7">
                  <div className="grid gap-5 lg:grid-cols-12">
                    {/* Philosophy Anchor Track */}
                    <div className="flex flex-col justify-between space-y-4 lg:col-span-4">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span
                            className="font-serif-editorial inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-base font-bold"
                            style={{
                              backgroundColor: `color-mix(in srgb, ${era.accentVar} 14%, transparent)`,
                              color: era.accentVar,
                            }}
                          >
                            {era.roman}
                          </span>
                          <div>
                            <div className="text-[11px] font-medium text-[var(--text-muted)]">
                              {era.period}
                            </div>
                            <h2 className="font-serif-editorial text-xl font-bold text-[var(--text-primary)]">
                              {era.title}
                            </h2>
                          </div>
                        </div>
                        <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {era.paradigmShift}
                        </p>
                        {era.easternParallel && (
                          <div className="mt-3 rounded-xl border border-[var(--accent-gold)]/30 bg-[color-mix(in_srgb,var(--accent-gold)_8%,var(--bg-surface))] p-3 text-[11px]">
                            <div className="flex items-center gap-1 font-semibold text-[var(--accent-gold)]">
                              <Globe2 className="h-3 w-3" /> 东方对照 · {era.easternParallel.title}
                            </div>
                            <div className="mt-1 text-[var(--text-secondary)]">
                              {era.easternParallel.thinkers}
                            </div>
                            {DAOSHU_BRIDGE_BY_ERA[era.id] && (
                              <a
                                href={DAOSHU_BRIDGE_BY_ERA[era.id].url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-2 inline-flex items-center gap-1 font-semibold text-[var(--accent-gold)] hover:underline"
                                title={DAOSHU_BRIDGE_BY_ERA[era.id].note}
                              >
                                去《道枢》对照研习 <ArrowUpRight className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                      <Link
                        to={`/era/${era.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-gold)] hover:underline"
                      >
                        进入「{era.title}」主线 <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    {/* 4 Cultural Tracks */}
                    <div className="grid items-start gap-3 sm:grid-cols-2 lg:col-span-8">
                      {echoes.map((echo) => (
                        <CulturalEchoCard
                          key={`${era.id}-${echo.domain}-${echo.title}`}
                          echo={echo}
                          compact
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Tab 3: Four-Domain Evolution Tracks */}
      {activeTab === 'tracks' && (
        <section className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {DOMAIN_EVOLUTION_TRACKS.map((track) => {
              const meta = CULTURAL_DOMAIN_META[track.domain];
              const active = track.domain === activeTrack.domain;
              return (
                <button
                  key={track.domain}
                  type="button"
                  onClick={() => setTrackDomain(track.domain)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'shadow-sm'
                      : 'border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                  }`}
                  style={
                    active
                      ? { borderColor: meta.color, backgroundColor: meta.bg }
                      : undefined
                  }
                >
                  <div
                    className="text-xs font-bold"
                    style={{ color: meta.color }}
                  >
                    {meta.label} × 哲学
                  </div>
                  <div className="font-serif-editorial mt-1 text-sm font-bold text-[var(--text-primary)]">
                    {track.subtitle}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="card-editorial space-y-6 rounded-3xl p-6 sm:p-8">
            <div className="border-b border-[var(--border-color)] pb-5">
              <div
                className="inline-flex rounded-full px-3 py-0.5 text-[11px] font-semibold"
                style={{
                  backgroundColor: CULTURAL_DOMAIN_META[activeTrack.domain].bg,
                  color: CULTURAL_DOMAIN_META[activeTrack.domain].color,
                }}
              >
                {CULTURAL_DOMAIN_META[activeTrack.domain].label}演进长卷 · 8 大时代
              </div>
              <h2 className="font-serif-editorial mt-3 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {activeTrack.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-[var(--accent-gold)]">
                核心追问：{activeTrack.guidingQuestion}
              </p>
              <p className="prose-philosophy mt-3 text-sm sm:text-base">
                {activeTrack.arcSummary}
              </p>
            </div>

            {activeTrack.domain === 'art' && (
              <div className="space-y-3 rounded-2xl border border-[var(--accent-sage)]/30 bg-[color-mix(in_srgb,var(--accent-sage)_6%,var(--bg-surface))] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[var(--accent-sage)]">
                    典藏艺术与声乐快览（点击任意卡片预览作品或离线试听声乐动机）
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    共 {ARTWORKS_CATALOG.length} 件
                  </span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {ARTWORKS_CATALOG.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => setGalleryPreviewId(art.id)}
                      className="flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2 text-left text-xs transition hover:border-[var(--accent-sage)]"
                    >
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[color-mix(in_srgb,var(--accent-sage)_14%,transparent)] text-[var(--accent-sage)]">
                        {art.audioMotif ? <Music2 className="h-3.5 w-3.5" /> : <ImageIcon className="h-3.5 w-3.5" />}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-[var(--text-primary)]">{art.title}</div>
                        <div className="truncate text-[10px] text-[var(--text-muted)]">
                          {art.audioMotif ? '离线试听动机' : art.year}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="relative space-y-4 pl-6 before:absolute before:bottom-3 before:left-2 before:top-3 before:w-px before:bg-[var(--border-strong)]">
              {activeTrack.stages.map((stage, idx) => {
                const era = ERAS.find((e) => e.id === stage.eraId);
                return (
                  <div
                    key={stage.eraId}
                    className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)]/70 p-4 sm:p-5"
                  >
                    <span
                      className="absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[var(--bg-page)]"
                      style={{
                        backgroundColor: CULTURAL_DOMAIN_META[activeTrack.domain].color,
                      }}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-serif-editorial font-bold text-[var(--text-muted)]">
                          0{idx + 1}
                        </span>
                        <Link
                          to={`/era/${stage.eraId}`}
                          className="font-semibold hover:underline"
                          style={{ color: era?.accentVar ?? 'var(--accent-gold)' }}
                        >
                          {era?.roman}. {era?.title}
                        </Link>
                        <span className="text-[var(--text-muted)]">· {stage.period}</span>
                      </div>
                      <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                        {stage.landmark}
                      </span>
                    </div>

                    <h3 className="font-serif-editorial mt-2 text-lg font-bold text-[var(--text-primary)]">
                      {stage.headline}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <RichPhilosophyText text={stage.synthesis} />
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      {stage.philosopherIds.map((pid) => {
                        const p = PHILOSOPHER_MAP[pid];
                        if (!p) return null;
                        return (
                          <Link
                            key={pid}
                            to={`/philosopher/${pid}`}
                            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                          >
                            {p.name.split('（')[0]}
                          </Link>
                        );
                      })}
                      {stage.keyTermIds.map((tid) => {
                        const t = GLOSSARY_MAP[tid];
                        if (!t) return null;
                        return (
                          <Link
                            key={tid}
                            to={`/glossary?q=${encodeURIComponent(t.term)}`}
                            className="rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_12%,transparent)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-gold)] hover:underline"
                          >
                            #{t.term}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <ArtworkPreviewModal
        artworkId={galleryPreviewId}
        onClose={() => setGalleryPreviewId(null)}
      />
    </div>
  );
};
