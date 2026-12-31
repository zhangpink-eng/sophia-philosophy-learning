import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Stamp } from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import { CLASSIC_READING_MAP } from '../../data/classicReadings';

interface PaletteSpec {
  id: 'parchment' | 'terracotta' | 'obsidian';
  label: string;
  bg: string;
  panel: string;
  border: string;
  ink: string;
  muted: string;
  accent: string;
  sealBg: string;
  sealInk: string;
}

const PALETTES: PaletteSpec[] = [
  {
    id: 'parchment',
    label: '羊皮纸典藏',
    bg: '#F7F1E3',
    panel: '#EFE6D2',
    border: '#B08338',
    ink: '#2A2118',
    muted: '#6E5D48',
    accent: '#A63A2B',
    sealBg: '#A63A2B',
    sealInk: '#FFFDF8',
  },
  {
    id: 'terracotta',
    label: '赭石版画',
    bg: '#F4EAE0',
    panel: '#E9D9C8',
    border: '#8E3826',
    ink: '#231814',
    muted: '#6C4F43',
    accent: '#8E3826',
    sealBg: '#294A70',
    sealInk: '#F7F1E3',
  },
  {
    id: 'obsidian',
    label: '深夜墨金',
    bg: '#14171D',
    panel: '#1C212A',
    border: '#C99B4E',
    ink: '#F2ECE0',
    muted: '#9FA3AC',
    accent: '#C99B4E',
    sealBg: '#C99B4E',
    sealInk: '#14171D',
  },
];

interface SourceCard {
  id: string;
  label: string;
  quote: string;
  author: string;
  work: string;
  defaultNote: string;
}

const BUILTIN_SAMPLES: SourceCard[] = [
  {
    id: 'sample-socrates',
    label: '苏格拉底 · 《申辩篇》',
    quote: '未经审视的人生不值得过。',
    author: '苏格拉底',
    work: '《申辩篇》38a',
    defaultNote: '真正的清醒，始于温柔地怀疑自己习以为常的默认答案。',
  },
  {
    id: 'sample-kant',
    label: '康德 · 《实践理性批判》',
    quote: '有两样东西，越是经常而持久地思考，就越令人心生敬畏：我头顶的星空，和我心中的道德律。',
    author: '康德',
    work: '《实践理性批判》结语',
    defaultNote: '外在宇宙愈广阔，人能依理性自律而守住尊严的事实愈令人动容。',
  },
  {
    id: 'sample-dante',
    label: '但丁 · 《神曲·天堂篇》',
    quote: '推动太阳和群星的爱。',
    author: '但丁',
    work: '《神曲·天堂篇》XXXIII',
    defaultNote: '秩序、求知与爱并非彼此割裂，而在最高处融为同一个引擎。',
  },
];

function wrapMixedLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  const paragraphs = text.split('\n');
  for (const para of paragraphs) {
    let line = '';
    for (const ch of para) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line.length > 0) {
        lines.push(line);
        line = ch;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

export const ExLibrisExporter: React.FC = () => {
  const { bookmarkedQuotes, readingAnnotations, customReadings } = useStudy();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const sources = useMemo<SourceCard[]>(() => {
    const userQuotes: SourceCard[] = bookmarkedQuotes.slice(0, 12).map((q) => ({
      id: `q:${q.id}`,
      label: `金句 · ${q.philosopherName}`,
      quote: q.chinese,
      author: q.philosopherName,
      work: q.source,
      defaultNote: '摘录自《爱智之径》经典细读收藏',
    }));
    const userAnns: SourceCard[] = Object.entries(readingAnnotations)
      .filter(([, a]) => a.text.trim().length >= 6)
      .slice(0, 8)
      .map(([key, ann]) => {
        const [rid, pid] = key.split('::');
        const reading = CLASSIC_READING_MAP[rid] ?? customReadings.find((r) => r.id === rid);
        const passage = reading?.passages.find((p) => p.id === pid);
        return {
          id: `a:${key}`,
          label: `批注 · ${reading?.workTitle ?? rid}`,
          quote: passage?.keySentence ?? ann.text.slice(0, 80),
          author: reading?.authorName ?? '哲学家',
          work: reading?.workTitle ?? '个人细读',
          defaultNote: ann.text.slice(0, 120),
        };
      });
    return [...userQuotes, ...userAnns, ...BUILTIN_SAMPLES];
  }, [bookmarkedQuotes, customReadings, readingAnnotations]);

  const [sourceId, setSourceId] = useState(sources[0].id);
  const [paletteId, setPaletteId] = useState<PaletteSpec['id']>('parchment');
  const [sealText, setSealText] = useState('爱智藏书');
  const [reflection, setReflection] = useState(sources[0].defaultNote);

  const activeSource = sources.find((s) => s.id === sourceId) ?? sources[0];
  const palette = PALETTES.find((p) => p.id === paletteId) ?? PALETTES[0];

  useEffect(() => {
    setReflection(activeSource.defaultNote);
  }, [activeSource.id, activeSource.defaultNote]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 900;
    const H = 1125;
    ctx.clearRect(0, 0, W, H);

    // Background
    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle double ornamental frame
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    ctx.lineWidth = 1.2;
    ctx.strokeRect(56, 56, W - 112, H - 112);

    // Header EX LIBRIS
    ctx.fillStyle = palette.muted;
    ctx.font = '600 18px Georgia, "Songti SC", serif';
    ctx.textAlign = 'center';
    ctx.fillText('EX LIBRIS · SOPHIA · 爱智之径', W / 2, 122);

    // Decorative divider + Phi emblem
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(220, 152);
    ctx.lineTo(410, 152);
    ctx.moveTo(490, 152);
    ctx.lineTo(680, 152);
    ctx.stroke();

    ctx.fillStyle = palette.accent;
    ctx.font = '700 36px Georgia, serif';
    ctx.fillText('Φ', W / 2, 165);

    // Opening quotation mark
    ctx.fillStyle = palette.border;
    ctx.font = '700 110px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('“', 96, 305);

    // Main quote wrapped
    ctx.fillStyle = palette.ink;
    ctx.font = '700 40px "Songti SC", "Noto Serif SC", Georgia, serif';
    ctx.textAlign = 'left';
    const quoteLines = wrapMixedLines(ctx, activeSource.quote, 670).slice(0, 8);
    let qy = 355;
    quoteLines.forEach((line) => {
      ctx.fillText(line, 115, qy);
      qy += 64;
    });

    // Attribution
    const attrY = Math.max(qy + 26, 560);
    ctx.fillStyle = palette.accent;
    ctx.font = '600 24px "Songti SC", Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(`—— ${activeSource.author} · ${activeSource.work}`, 780, attrY);

    // Personal reflection box
    if (reflection.trim()) {
      const boxY = Math.min(attrY + 75, 760);
      ctx.fillStyle = palette.panel;
      ctx.fillRect(102, boxY, W - 204, 170);
      ctx.strokeStyle = palette.border;
      ctx.lineWidth = 1;
      ctx.strokeRect(102, boxY, W - 204, 170);

      ctx.fillStyle = palette.muted;
      ctx.font = '600 16px "Songti SC", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('我的读后批注', 130, boxY + 38);

      ctx.fillStyle = palette.ink;
      ctx.font = '400 22px "Songti SC", Georgia, serif';
      const noteLines = wrapMixedLines(ctx, reflection.trim(), W - 260).slice(0, 3);
      noteLines.forEach((line, idx) => {
        ctx.fillText(line, 130, boxY + 78 + idx * 36);
      });
    }

    // Bottom corner stamp & date
    const stampX = 110;
    const stampY = 965;
    ctx.fillStyle = palette.sealBg;
    ctx.fillRect(stampX, stampY, 84, 84);
    ctx.strokeStyle = palette.sealInk;
    ctx.lineWidth = 2;
    ctx.strokeRect(stampX + 6, stampY + 6, 72, 72);

    const chars = (sealText.trim() || '爱智藏书').slice(0, 4);
    ctx.fillStyle = palette.sealInk;
    ctx.font = '700 24px "Songti SC", Georgia, serif';
    ctx.textAlign = 'center';
    if (chars.length >= 4) {
      ctx.fillText(chars.slice(0, 2), stampX + 42, stampY + 36);
      ctx.fillText(chars.slice(2, 4), stampX + 42, stampY + 66);
    } else {
      ctx.fillText(chars, stampX + 42, stampY + 50);
    }

    ctx.fillStyle = palette.muted;
    ctx.font = '500 18px Georgia, "Songti SC", serif';
    ctx.textAlign = 'right';
    ctx.fillText(`藏录于 ${new Date().toISOString().slice(0, 10)}`, 790, 1002);
    ctx.fillText('SOPHIA PHILOSOPHY ARCHIVE', 790, 1030);
  }, [activeSource, palette, reflection, sealText]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `sophia-exlibris-${new Date().toISOString().slice(0, 10)}.png`;
    a.click();
  };

  return (
    <div className="card-editorial space-y-5 rounded-3xl p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-terracotta)]">
            <Stamp className="h-3.5 w-3.5" /> 哲学藏书票 / 思辨卡片导出
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            把收藏的原典金句与个人批注一键排成复古版画风高清 PNG（900×1125）。
          </p>
        </div>
        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-terracotta)] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-92"
        >
          <Download className="h-3.5 w-3.5" /> 导出高清 PNG 藏书票
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-12 md:items-start">
        <div className="flex justify-center md:col-span-5">
          <canvas
            ref={canvasRef}
            width={900}
            height={1125}
            className="h-auto w-full max-w-[280px] rounded-2xl border border-[var(--border-color)] shadow-md"
            aria-label="藏书票预览画布"
          />
        </div>

        <div className="space-y-4 text-xs md:col-span-7">
          <div>
            <label className="font-semibold text-[var(--text-secondary)]">选择金句 / 批注来源</label>
            <select
              value={sourceId}
              onChange={(e) => setSourceId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
            >
              {sources.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label} — {s.quote.slice(0, 26)}…
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-semibold text-[var(--text-secondary)]">藏书票配色风格</label>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {PALETTES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPaletteId(p.id)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 font-medium transition ${
                    paletteId === p.id
                      ? 'border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] text-[var(--text-primary)]'
                      : 'border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-secondary)]'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: p.bg }}
                  />
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="font-semibold text-[var(--text-secondary)]">个人读后批注</label>
            <textarea
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              rows={3}
              className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3 leading-relaxed text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
            />
          </div>

          <div>
            <label className="font-semibold text-[var(--text-secondary)]">印章题字（最多 4 字）</label>
            <input
              value={sealText}
              maxLength={4}
              onChange={(e) => setSealText(e.target.value)}
              className="mt-1.5 w-40 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
