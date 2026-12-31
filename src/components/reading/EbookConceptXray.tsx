import React, { useMemo, useState } from 'react';
import { Activity, Check, Plus, Sparkles } from 'lucide-react';
import type { ParsedEbook } from '../../services/ebookParser';
import { GLOSSARY_TERMS } from '../../data/glossary';

export interface XraySelectedItem {
  chapterIdx: number;
  paraIdx: number;
  chapterTitle: string;
  text: string;
}

interface Props {
  book: ParsedEbook;
  onAddParagraphs: (items: XraySelectedItem[]) => void;
}

const CORE_ROOT_CONCEPTS = [
  '正义',
  '自由',
  '权力',
  '命运',
  '德性',
  '理性',
  '真理',
  '国家',
  '法律',
  '幸福',
  '灵魂',
  '自然',
  '存在',
  '理念',
  '上帝',
  '道德',
  '知识',
  '时间',
  '怀疑',
  '美德',
  '契约',
  '异化',
  '辩证法',
  '公民',
  '君主',
  '市场',
  '劳动',
  '宗教',
  '秩序',
  '善恶',
];

const CONCEPT_COLORS = [
  'var(--accent-gold)',
  'var(--accent-terracotta)',
  'var(--accent-ultramarine)',
  'var(--accent-sage)',
  'var(--accent-plum)',
  'var(--accent-ochre)',
  '#4A7C7D',
  '#8C4A5E',
];

function buildDefaultDictionary(): string[] {
  const set = new Set<string>(CORE_ROOT_CONCEPTS);
  GLOSSARY_TERMS.forEach((t) => {
    const stripped = t.term.replace(/（[^）]*）|\([^)]*\)/g, '').trim();
    stripped.split(/\s*[\/／、]\s*/).forEach((part) => {
      const clean = part.trim();
      if (clean.length >= 2 && clean.length <= 5) set.add(clean);
    });
  });
  return Array.from(set);
}

const DEFAULT_CONCEPTS = buildDefaultDictionary();

function countHits(text: string, term: string): number {
  let count = 0;
  let idx = 0;
  while (true) {
    const found = text.indexOf(term, idx);
    if (found === -1) break;
    count += 1;
    idx = found + term.length;
  }
  return count;
}

export const EbookConceptXray: React.FC<Props> = ({ book, onAddParagraphs }) => {
  const [customTerms, setCustomTerms] = useState<string[]>([]);
  const [newTerm, setNewTerm] = useState('');
  const [activeConcept, setActiveConcept] = useState<string | null>(null);
  const [activeChapterIdx, setActiveChapterIdx] = useState<number | null>(null);
  const [activePair, setActivePair] = useState<[string, string] | null>(null);
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null);

  const analysis = useMemo(() => {
    const pool = Array.from(new Set([...customTerms, ...DEFAULT_CONCEPTS]));
    const totalCounts = new Map<string, number>();
    const chapterMatrix = new Map<string, number[]>();

    pool.forEach((term) => {
      let total = 0;
      const perChapter = book.chapters.map((ch) => {
        let c = 0;
        for (const p of ch.paragraphs) c += countHits(p, term);
        total += c;
        return c;
      });
      if (total > 0) {
        totalCounts.set(term, total);
        chapterMatrix.set(term, perChapter);
      }
    });

    // Prioritize custom user terms, then top occurring philosophical concepts (up to 8)
    const topConcepts = Array.from(totalCounts.entries())
      .sort((a, b) => {
        const aCustom = customTerms.includes(a[0]) ? 1 : 0;
        const bCustom = customTerms.includes(b[0]) ? 1 : 0;
        if (aCustom !== bCustom) return bCustom - aCustom;
        return b[1] - a[1];
      })
      .slice(0, 8)
      .map(([term, count], idx) => ({
        term,
        count,
        color: CONCEPT_COLORS[idx % CONCEPT_COLORS.length],
        perChapter: chapterMatrix.get(term) ?? [],
      }));

    const topNames = topConcepts.map((c) => c.term);

    // Paragraph-level co-occurrence pairs & density scoring
    const pairCounts = new Map<string, number>();
    const paraScores: {
      chapterIdx: number;
      paraIdx: number;
      chapterTitle: string;
      text: string;
      hits: { term: string; count: number }[];
      score: number;
    }[] = [];

    book.chapters.forEach((ch, chapterIdx) => {
      ch.paragraphs.forEach((text, paraIdx) => {
        if (text.length < 24) return;
        const hits: { term: string; count: number }[] = [];
        let score = 0;
        for (const term of topNames) {
          const c = countHits(text, term);
          if (c > 0) {
            hits.push({ term, count: c });
            score += c + 1; // bonus for concept diversity
          }
        }
        if (hits.length > 0) {
          paraScores.push({ chapterIdx, paraIdx, chapterTitle: ch.title, text, hits, score });
        }
        for (let i = 0; i < hits.length; i += 1) {
          for (let j = i + 1; j < hits.length; j += 1) {
            const pair = [hits[i].term, hits[j].term].sort().join('||');
            pairCounts.set(pair, (pairCounts.get(pair) ?? 0) + 1);
          }
        }
      });
    });

    const edges = Array.from(pairCounts.entries())
      .map(([k, weight]) => {
        const [a, b] = k.split('||');
        return { a, b, weight };
      })
      .sort((x, y) => y.weight - x.weight)
      .slice(0, 12);

    const maxChapterTotal = Math.max(
      1,
      ...book.chapters.map((_, ci) =>
        topConcepts.reduce((s, c) => s + (c.perChapter[ci] ?? 0), 0),
      ),
    );

    const maxSingleConcept = Math.max(
      1,
      ...topConcepts.flatMap((c) => c.perChapter),
    );

    return { topConcepts, edges, paraScores, maxChapterTotal, maxSingleConcept };
  }, [book, customTerms]);

  const handleAddCustomTerm = (e: React.FormEvent) => {
    e.preventDefault();
    const t = newTerm.trim();
    if (!t || t.length < 2) return;
    if (!customTerms.includes(t)) setCustomTerms((prev) => [t, ...prev]);
    setNewTerm('');
  };

  const goldenPassages = useMemo(() => {
    let pool = analysis.paraScores;
    if (activeChapterIdx !== null) {
      pool = pool.filter((p) => p.chapterIdx === activeChapterIdx);
    }
    if (activePair) {
      const [pa, pb] = activePair;
      pool = pool.filter(
        (p) => p.hits.some((h) => h.term === pa) && p.hits.some((h) => h.term === pb),
      );
    } else if (activeConcept) {
      pool = pool.filter((p) => p.hits.some((h) => h.term === activeConcept));
    }
    return [...pool].sort((a, b) => b.score - a.score).slice(0, 5);
  }, [analysis.paraScores, activeChapterIdx, activeConcept, activePair]);

  const addPassage = (item: XraySelectedItem, key: string) => {
    onAddParagraphs([item]);
    setJustAddedKey(key);
    window.setTimeout(() => setJustAddedKey((cur) => (cur === key ? null : cur)), 1500);
  };

  const maxEdgeWeight = Math.max(1, ...analysis.edges.map((e) => e.weight));
  const nodePositions = useMemo(() => {
    const map = new Map<string, { x: number; y: number }>();
    const cx = 180;
    const cy = 115;
    const n = analysis.topConcepts.length;
    analysis.topConcepts.forEach((c, idx) => {
      const angle = (-90 + (360 / Math.max(1, n)) * idx) * (Math.PI / 180);
      map.set(c.term, {
        x: cx + Math.cos(angle) * 122,
        y: cy + Math.sin(angle) * 82,
      });
    });
    return map;
  }, [analysis.topConcepts]);

  const barCount = Math.min(book.chapters.length, 48);
  const barStep = 580 / Math.max(1, barCount);

  return (
    <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-5 text-xs">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-[var(--accent-gold)]" />
          <div>
            <div className="font-semibold text-[var(--text-primary)]">
              全书数字人文概念 X 光机（纯前端扫描 · 零 API 消耗）
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">
              已扫描 {book.chapters.length} 章 · 识别 {analysis.topConcepts.length} 个核心高频概念 · 点击热力柱或共现连线定位黄金段落
            </div>
          </div>
        </div>
        <form onSubmit={handleAddCustomTerm} className="flex items-center gap-1.5">
          <input
            value={newTerm}
            onChange={(e) => setNewTerm(e.target.value)}
            placeholder="自定义概念如：美德"
            className="w-36 rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1.5 text-[11px] text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-gold)] px-2.5 py-1.5 text-[11px] font-semibold text-white hover:opacity-92"
          >
            <Plus className="h-3 w-3" /> 追踪
          </button>
        </form>
      </div>

      {analysis.topConcepts.length === 0 ? (
        <div className="subtle-surface rounded-2xl p-8 text-center text-sm text-[var(--text-secondary)]">
          当前书本未命中内置中文哲学术语，可在上方输入你想追踪的任意关键词（如书中的核心人名或概念）开始扫描。
        </div>
      ) : (
        <>
          {/* Concept Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setActiveConcept(null);
                setActivePair(null);
                setActiveChapterIdx(null);
              }}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                !activeConcept && !activePair && activeChapterIdx === null
                  ? 'bg-[var(--text-primary)] text-[var(--bg-page)]'
                  : 'border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
              }`}
            >
              全部概念
            </button>
            {analysis.topConcepts.map((c) => {
              const selected = activeConcept === c.term;
              return (
                <button
                  key={c.term}
                  type="button"
                  onClick={() => {
                    setActivePair(null);
                    setActiveConcept(selected ? null : c.term);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition"
                  style={{
                    borderColor: selected ? c.color : 'var(--border-color)',
                    backgroundColor: selected
                      ? `color-mix(in srgb, ${c.color} 18%, var(--bg-surface))`
                      : 'var(--bg-surface)',
                    color: selected ? c.color : 'var(--text-primary)',
                  }}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: c.color }} />
                  {c.term}
                  <span className="tabular-nums opacity-70">{c.count}</span>
                </button>
              );
            })}
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* Heatmap River SVG */}
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 lg:col-span-7">
              <div className="mb-2 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[var(--text-primary)]">
                  ① 全书概念热力河床图（{activeConcept ?? '全部概念叠加'}）
                </span>
                <span className="text-[var(--text-muted)]">点击章节柱筛选高峰段落</span>
              </div>
              <svg viewBox="0 0 620 185" className="h-auto w-full" aria-label="全书概念热力河床图">
                {[0, 0.5, 1].map((lv) => (
                  <line
                    key={lv}
                    x1={20}
                    x2={600}
                    y1={145 - lv * 120}
                    y2={145 - lv * 120}
                    stroke="var(--border-color)"
                    strokeDasharray={lv === 0 ? undefined : '3 3'}
                  />
                ))}
                {book.chapters.slice(0, barCount).map((ch, ci) => {
                  const total = activeConcept
                    ? (analysis.topConcepts.find((c) => c.term === activeConcept)?.perChapter[ci] ?? 0)
                    : analysis.topConcepts.reduce((s, c) => s + (c.perChapter[ci] ?? 0), 0);
                  const denom = activeConcept ? analysis.maxSingleConcept : analysis.maxChapterTotal;
                  const h = Math.max(total > 0 ? 6 : 2, (total / denom) * 116);
                  const x = 22 + ci * barStep;
                  const w = Math.max(4, barStep - 4);
                  const isSel = activeChapterIdx === ci;
                  const fillColor = activeConcept
                    ? (analysis.topConcepts.find((c) => c.term === activeConcept)?.color ?? 'var(--accent-gold)')
                    : 'var(--accent-gold)';
                  return (
                    <g
                      key={ch.id}
                      role="button"
                      tabIndex={0}
                      className="cursor-pointer"
                      onClick={() => setActiveChapterIdx(isSel ? null : ci)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveChapterIdx(isSel ? null : ci);
                        }
                      }}
                    >
                      <title>{`${ch.title}：命中 ${total} 次`}</title>
                      <rect
                        x={x}
                        y={145 - h}
                        width={w}
                        height={h}
                        rx={Math.min(5, w / 2)}
                        fill={isSel ? 'var(--accent-terracotta)' : fillColor}
                        opacity={activeChapterIdx === null || isSel ? 0.88 : 0.35}
                      />
                      {barCount <= 16 && (
                        <text
                          x={x + w / 2}
                          y={163}
                          textAnchor="middle"
                          fontSize={9}
                          fill="var(--text-muted)"
                        >
                          {ci + 1}
                        </text>
                      )}
                    </g>
                  );
                })}
                <text x={20} y={179} fontSize={9} fill="var(--text-muted)">
                  第 1 章
                </text>
                <text x={600} y={179} textAnchor="end" fontSize={9} fill="var(--text-muted)">
                  第 {book.chapters.length} 章
                </text>
              </svg>
            </div>

            {/* Co-occurrence Star Graph SVG */}
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 lg:col-span-5">
              <div className="mb-2 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[var(--text-primary)]">② 概念共现星图</span>
                <span className="text-[var(--text-muted)]">点击连线查看概念交锋段</span>
              </div>
              <svg viewBox="0 0 360 230" className="h-auto w-full" aria-label="概念共现星图">
                {analysis.edges.map((e) => {
                  const pa = nodePositions.get(e.a);
                  const pb = nodePositions.get(e.b);
                  if (!pa || !pb) return null;
                  const isPair =
                    activePair &&
                    ((activePair[0] === e.a && activePair[1] === e.b) ||
                      (activePair[0] === e.b && activePair[1] === e.a));
                  return (
                    <line
                      key={`${e.a}-${e.b}`}
                      x1={pa.x}
                      y1={pa.y}
                      x2={pb.x}
                      y2={pb.y}
                      role="button"
                      tabIndex={0}
                      className="cursor-pointer"
                      stroke={isPair ? 'var(--accent-terracotta)' : 'var(--border-strong)'}
                      strokeWidth={1.5 + (e.weight / maxEdgeWeight) * 4}
                      strokeOpacity={isPair ? 0.95 : 0.55}
                      onClick={() => {
                        setActiveConcept(null);
                        setActivePair(isPair ? null : [e.a, e.b]);
                      }}
                    >
                      <title>{`${e.a} × ${e.b}：同段共现 ${e.weight} 次`}</title>
                    </line>
                  );
                })}
                {analysis.topConcepts.map((c) => {
                  const pos = nodePositions.get(c.term);
                  if (!pos) return null;
                  const highlighted =
                    activeConcept === c.term ||
                    (activePair && (activePair[0] === c.term || activePair[1] === c.term));
                  return (
                    <g
                      key={c.term}
                      role="button"
                      tabIndex={0}
                      className="cursor-pointer"
                      onClick={() => {
                        setActivePair(null);
                        setActiveConcept(activeConcept === c.term ? null : c.term);
                      }}
                    >
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={highlighted ? 13 : 10}
                        fill={c.color}
                        stroke="var(--bg-surface)"
                        strokeWidth={2}
                      />
                      <text
                        x={pos.x}
                        y={pos.y + 24}
                        textAnchor="middle"
                        fontSize={10}
                        fontWeight={highlighted ? 700 : 600}
                        fill="var(--text-primary)"
                      >
                        {c.term}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Golden Passages Locator */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                ③ 黄金论证段推荐（Top {goldenPassages.length}）
                {activeChapterIdx !== null && (
                  <span className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--accent-terracotta)]">
                    限定：{book.chapters[activeChapterIdx]?.title}
                  </span>
                )}
                {activePair && (
                  <span className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--accent-ultramarine)]">
                    共现：{activePair[0]} × {activePair[1]}
                  </span>
                )}
              </div>
              {goldenPassages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onAddParagraphs(
                      goldenPassages.map((p) => ({
                        chapterIdx: p.chapterIdx,
                        paraIdx: p.paraIdx,
                        chapterTitle: p.chapterTitle,
                        text: p.text,
                      })),
                    );
                    setJustAddedKey('__all__');
                    window.setTimeout(() => setJustAddedKey(null), 1500);
                  }}
                  className="rounded-lg border border-[var(--accent-gold)]/55 bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] px-3 py-1 text-[11px] font-semibold text-[var(--accent-gold)] hover:border-[var(--accent-gold)]"
                >
                  {justAddedKey === '__all__' ? '✓ 已全部加入选段篮' : '一键将全部推荐段加入选段篮'}
                </button>
              )}
            </div>

            {goldenPassages.length === 0 ? (
              <div className="subtle-surface rounded-xl p-5 text-center text-[var(--text-muted)]">
                当前筛选组合下暂无共现段落，可点击「全部概念」放宽条件。
              </div>
            ) : (
              <div className="space-y-2">
                {goldenPassages.map((gp) => {
                  const key = `${gp.chapterIdx}-${gp.paraIdx}`;
                  const added = justAddedKey === key;
                  return (
                    <div
                      key={key}
                      className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5"
                    >
                      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-semibold text-[var(--text-secondary)]">
                            {gp.chapterTitle} · 第 {gp.paraIdx + 1} 段
                          </span>
                          {gp.hits.map((h) => (
                            <span
                              key={h.term}
                              className="rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_14%,transparent)] px-2 py-0.5 font-medium text-[var(--accent-gold)]"
                            >
                              {h.term}×{h.count}
                            </span>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            addPassage(
                              {
                                chapterIdx: gp.chapterIdx,
                                paraIdx: gp.paraIdx,
                                chapterTitle: gp.chapterTitle,
                                text: gp.text,
                              },
                              key,
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-gold)] px-2.5 py-1 text-[10px] font-semibold text-white hover:opacity-92"
                        >
                          {added ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                          {added ? '已加入选段篮' : '加入选段篮并定位'}
                        </button>
                      </div>
                      <p className="prose-philosophy line-clamp-3 text-[13px] leading-relaxed text-[var(--text-primary)]">
                        {gp.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
