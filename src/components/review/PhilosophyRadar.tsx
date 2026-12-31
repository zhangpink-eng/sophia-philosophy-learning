import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import { PHILOSOPHER_MAP } from '../../data/philosophers';
import { CLASSIC_READING_MAP } from '../../data/classicReadings';

interface AxisDef {
  id: string;
  label: string;
  color: string;
  philosophers: string[];
  readings: string[];
  experiments: string[];
  suggestId: string;
  archetype: string;
  summary: string;
}

const AXES: AxisDef[] = [
  {
    id: 'rationalism',
    label: '唯理思辨',
    color: 'var(--accent-ultramarine)',
    philosophers: ['parmenides', 'zeno-elea', 'plato', 'descartes', 'spinoza', 'leibniz', 'kant', 'hegel'],
    readings: ['plato-cave', 'descartes-cogito', 'hegel-master-slave', 'res-divine-comedy'],
    experiments: ['cave-prisoner', 'brain-in-a-vat'],
    suggestId: 'spinoza',
    archetype: '理性建筑师',
    summary: '你偏好追问底层第一原则与严密推演，享受从怀疑出发搭起逻辑大厦的澄明感。',
  },
  {
    id: 'empiricism',
    label: '经验求证',
    color: 'var(--accent-sage)',
    philosophers: ['thales', 'bacon', 'locke', 'berkeley', 'hume', 'russell', 'popper', 'kuhn', 'chalmers'],
    readings: ['hume-causation', 'res-origin-of-species'],
    experiments: ['humes-turkey', 'chinese-room', 'ship-of-theseus'],
    suggestId: 'hume',
    archetype: '冷静求证派',
    summary: '你重视感官证据、可证伪性与概念清晰度，对空洞宏大叙事保持健康警惕。',
  },
  {
    id: 'virtue',
    label: '德性修身',
    color: 'var(--accent-gold)',
    philosophers: ['socrates', 'aristotle', 'epicurus', 'epictetus', 'augustine', 'aquinas', 'nussbaum'],
    readings: ['aristotle-ergon', 'epictetus-enchiridion', 'res-oedipus'],
    experiments: ['trolley-problem'],
    suggestId: 'epictetus',
    archetype: '古典修身者',
    summary: '你把哲学看作一门活出来的艺术，关心如何在动荡日常里安顿心灵、锤炼品格。',
  },
  {
    id: 'existence',
    label: '存在自由',
    color: 'var(--accent-plum)',
    philosophers: ['schopenhauer', 'kierkegaard', 'nietzsche', 'heidegger', 'sartre', 'beauvoir', 'james'],
    readings: ['nietzsche-madman', 'sartre-humanism', 'res-hamlet-doubt', 'res-grand-inquisitor'],
    experiments: ['sisyphus-rock', 'experience-machine', 'pascals-wager'],
    suggestId: 'sartre',
    archetype: '清醒存在者',
    summary: '你敢于直面虚无、荒诞与选择之重，追求在无标准答案的世上活出本真。',
  },
  {
    id: 'justice',
    label: '正义批判',
    color: 'var(--accent-terracotta)',
    philosophers: ['hobbes', 'rousseau', 'marx', 'mill', 'foucault', 'rawls', 'arendt', 'adorno', 'habermas', 'nozick'],
    readings: ['kant-enlightenment', 'mill-liberty', 'arendt-eichmann', 'res-melian-dialogue'],
    experiments: ['veil-of-ignorance'],
    suggestId: 'rawls',
    archetype: '公共批判者',
    summary: '你敏锐关注权力、话语、制度与弱者尊严，习惯把哲学放回现实社会现场检验。',
  },
  {
    id: 'aesthetics',
    label: '美学超越',
    color: 'var(--accent-ochre)',
    philosophers: ['heraclitus', 'pyrrho', 'plotinus', 'ockham', 'fichte', 'husserl', 'wittgenstein'],
    readings: ['augustine-time', 'res-poetics-catharsis', 'res-job-theodicy'],
    experiments: ['ship-of-theseus'],
    suggestId: 'wittgenstein',
    archetype: '诗意静观者',
    summary: '你着迷于语言边界、时间流动、悲剧净化与不可说处散发出的静默光辉。',
  },
];

export const PhilosophyRadar: React.FC = () => {
  const {
    completedPhilosophers,
    bookmarkedPhilosophers,
    completedReadings,
    experimentResults,
    gameStats,
  } = useStudy();

  const stats = useMemo(() => {
    const completedSet = new Set(completedPhilosophers);
    const savedSet = new Set(bookmarkedPhilosophers);
    const readingSet = new Set(completedReadings);
    const expSet = new Set(Object.keys(experimentResults));

    const scored = AXES.map((axis) => {
      let raw = 0;
      axis.philosophers.forEach((pid) => {
        if (completedSet.has(pid)) raw += 26;
        if (savedSet.has(pid)) raw += 10;
      });
      axis.readings.forEach((rid) => {
        if (readingSet.has(rid)) raw += 22;
      });
      axis.experiments.forEach((eid) => {
        if (expSet.has(eid)) raw += 18;
      });
      if (gameStats.playedGames.length > 0) {
        raw += Math.min(12, gameStats.playedGames.length * 3);
      }
      const value = Math.min(100, raw);
      return { axis, value };
    });

    const totalSignal = scored.reduce((s, item) => s + item.value, 0);
    // Use balanced starter preview shape when user has 0 history yet
    const display =
      totalSignal === 0
        ? scored.map((item, i) => ({
            axis: item.axis,
            value: [46, 38, 52, 44, 48, 34][i] ?? 40,
            isStarter: true,
          }))
        : scored.map((item) => ({
            axis: item.axis,
            value: Math.max(14, item.value),
            isStarter: false,
          }));

    const top = [...display].sort((a, b) => b.value - a.value)[0];
    const lowest = [...display].sort((a, b) => a.value - b.value).slice(0, 3);
    return { display, top, lowest, isStarter: totalSignal === 0 };
  }, [completedPhilosophers, bookmarkedPhilosophers, completedReadings, experimentResults, gameStats.playedGames.length]);

  const cx = 160;
  const cy = 148;
  const radius = 98;
  const angleFor = (idx: number) => (-90 + idx * 60) * (Math.PI / 180);
  const pointFor = (idx: number, ratio: number) => {
    const a = angleFor(idx);
    return `${(cx + Math.cos(a) * radius * ratio).toFixed(1)},${(cy + Math.sin(a) * radius * ratio).toFixed(1)}`;
  };

  const dataPolygon = stats.display.map((d, i) => pointFor(i, d.value / 100)).join(' ');

  return (
    <div className="card-editorial rounded-3xl p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
            <Compass className="h-3.5 w-3.5" /> 个人哲学坐标雷达
          </div>
          <h2 className="font-serif-editorial mt-1 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            {stats.isStarter ? '待探索的思想光谱（示例轮廓）' : `倾向原型：${stats.top.axis.archetype}`}
          </h2>
        </div>
        <span className="rounded-full border border-[var(--accent-gold)]/35 bg-[color-mix(in_srgb,var(--accent-gold)_11%,var(--bg-surface))] px-3 py-1 text-[11px] font-medium text-[var(--accent-gold)]">
          {stats.isStarter ? '完成研读后自动实时塑形' : `最强轴：${stats.top.axis.label}`}
        </span>
      </div>

      <div className="mt-5 grid gap-6 md:grid-cols-12 md:items-center">
        {/* Hex Radar SVG */}
        <div className="flex justify-center md:col-span-5">
          <svg viewBox="0 0 320 296" className="w-full max-w-[300px]" aria-label="个人哲学坐标六维雷达图">
            {[0.25, 0.5, 0.75, 1].map((level) => (
              <polygon
                key={level}
                points={AXES.map((_, i) => pointFor(i, level)).join(' ')}
                fill="none"
                stroke="var(--border-strong)"
                strokeOpacity={level === 1 ? 0.85 : 0.45}
                strokeWidth={1}
              />
            ))}
            {AXES.map((_, i) => {
              const a = angleFor(i);
              return (
                <line
                  key={`spoke-${i}`}
                  x1={cx}
                  y1={cy}
                  x2={cx + Math.cos(a) * radius}
                  y2={cy + Math.sin(a) * radius}
                  stroke="var(--border-color)"
                  strokeWidth={1}
                />
              );
            })}
            <polygon
              points={dataPolygon}
              fill="color-mix(in srgb, var(--accent-gold) 24%, transparent)"
              stroke="var(--accent-gold)"
              strokeWidth={2}
              strokeLinejoin="round"
            />
            {stats.display.map((d, i) => {
              const a = angleFor(i);
              const px = cx + Math.cos(a) * radius * (d.value / 100);
              const py = cy + Math.sin(a) * radius * (d.value / 100);
              const lx = cx + Math.cos(a) * (radius + 26);
              const ly = cy + Math.sin(a) * (radius + 22);
              return (
                <g key={d.axis.id}>
                  <circle cx={px} cy={py} r={4} fill="var(--accent-gold)" stroke="var(--bg-surface)" strokeWidth={1.5} />
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="var(--text-primary)"
                    fontSize={12}
                    fontWeight={600}
                  >
                    {d.axis.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Summary & Blind-spot recommendations */}
        <div className="space-y-4 md:col-span-7">
          <p className="prose-philosophy text-sm text-[var(--text-secondary)]">
            {stats.isStarter
              ? '当前尚无足够学习轨迹，图中展示的是均衡参考轮廓。当你标记研读哲学家、完成经典细读、体验思想实验或游艺决策后，六维坐标将自动实时演算并画出你独一无二的思想画像。'
              : stats.top.axis.summary}
          </p>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {stats.display.map((d) => (
              <div
                key={d.axis.id}
                className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/75 px-3 py-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[var(--text-secondary)]">{d.axis.label}</span>
                  <span className="font-bold tabular-nums" style={{ color: d.axis.color }}>
                    {d.isStarter ? '—' : d.value}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${d.value}%`, backgroundColor: d.axis.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-subtle)]/40 p-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-ultramarine)]">
              <Sparkles className="h-3.5 w-3.5" /> 拓宽视野建议（补齐盲区）
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
              {stats.lowest.map(({ axis }) => {
                const thinker = PHILOSOPHER_MAP[axis.suggestId];
                const sampleReading = CLASSIC_READING_MAP[axis.readings[0]];
                if (!thinker) return null;
                return (
                  <Link
                    key={axis.id}
                    to={sampleReading ? `/reader/${sampleReading.id}` : `/philosopher/${thinker.id}`}
                    className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                  >
                    <span>{axis.label}：</span>
                    <span className="font-semibold">{thinker.name.split('（')[0]}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
