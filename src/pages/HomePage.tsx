import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookMarked, BookOpen, BookOpenText, CheckCircle2, Compass, FlaskConical, Gamepad2, GitCompareArrows, Landmark, Network, Sparkles } from 'lucide-react';
import { ERAS } from '../data/eras';
import { THEMES } from '../data/themes';
import { PHILOSOPHERS, PHILOSOPHER_MAP } from '../data/philosophers';
import { THOUGHT_EXPERIMENTS } from '../data/experiments';
import { GLOSSARY_TERMS } from '../data/glossary';
import { useStudy } from '../context/StudyContext';

export const HomePage: React.FC = () => {
  const { completedPhilosophers, experimentResults, gameStats } = useStudy();
  const flagshipPhilosophers = PHILOSOPHERS.filter((p) => p.flagshipDiagramId && p.id !== 'parmenides').slice(0, 6);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero section */}
      <section className="relative overflow-hidden border-b border-[var(--border-color)] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-gold)]/40 bg-[color-mix(in_srgb,var(--accent-gold)_10%,var(--bg-surface))] px-3.5 py-1 text-xs font-medium text-[var(--accent-gold)]">
              <Compass className="h-3.5 w-3.5" /> 2,600 年西方哲学史 · 交互式沉浸学习
            </div>
            <h1 className="font-serif-editorial mt-5 text-4xl font-bold leading-[1.2] tracking-tight text-[var(--text-primary)] sm:text-5xl">
              从爱琴海的追问，到今日的自由与正义
            </h1>
            <p className="prose-philosophy mt-5 max-w-2xl text-[var(--text-secondary)]">
              拒绝枯燥名词堆砌。每位思想家配备<strong>「直觉导读 → 体系精讲 → 原典溯源」</strong>三层深度、全新<strong>「经典细读室」</strong>（12 篇逐段拆解 + 手动扩展任意书名/主题）、<strong>「文明共振馆」</strong>与<strong>「游艺馆」4 款哲思游戏</strong>，让理性冒险既有原典厚度又充满趣味。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/philosopher/plato"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-terracotta)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-92"
              >
                从柏拉图洞穴寓言启程 <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/experiments"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              >
                <FlaskConical className="h-4 w-4 text-[var(--accent-gold)]" /> 体验思想实验工坊
              </Link>
              <Link
                to="/review"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-ultramarine)] hover:text-[var(--accent-ultramarine)]"
              >
                <BookMarked className="h-4 w-4 text-[var(--accent-ultramarine)]" /> 个人书房与闪卡
              </Link>
            </div>
          </div>

          {/* Stats ribbon */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {[
              { label: '历史时代主线', value: `${ERAS.length} 大时期`, sub: '前 600 – 当代 AI' },
              { label: '核心哲学家', value: `${PHILOSOPHERS.length} 位`, sub: `已研读 ${completedPhilosophers.length} 位` },
              { label: '交互式模型', value: '19 个旗舰', sub: `含 ${GLOSSARY_TERMS.length} 条多语种术语` },
              { label: '多分支思想实验', value: `${THOUGHT_EXPERIMENTS.length} 场`, sub: `已完成 ${Object.keys(experimentResults).length} 场` },
            ].map((stat) => (
              <div key={stat.label} className="card-editorial rounded-2xl p-4">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">{stat.label}</div>
                <div className="font-serif-editorial mt-1 text-xl font-bold text-[var(--text-primary)]">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs text-[var(--accent-gold)]">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7 Eras timeline */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-terracotta)]">
              Chronological Spine · 历史脉络主线
            </div>
            <h2 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[var(--text-primary)]">
              八大思想时代
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            按时间顺序见证人类如何从自然本原追问，一步步走向现代科学、自由政治、存在焦虑与语言转向。
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ERAS.map((era) => {
            const done = era.philosopherIds.filter((id) => completedPhilosophers.includes(id)).length;
            const total = era.philosopherIds.length;
            return (
              <Link
                key={era.id}
                to={`/era/${era.id}`}
                className="card-editorial group flex flex-col rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="font-serif-editorial inline-flex h-10 w-10 items-center justify-center rounded-xl text-base font-bold"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${era.accentVar} 14%, transparent)`,
                      color: era.accentVar,
                    }}
                  >
                    {era.roman}
                  </span>
                  <span className="rounded-full border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                    {era.period}
                  </span>
                </div>

                <h3 className="font-serif-editorial mt-4 text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-terracotta)] transition-colors">
                  {era.title}
                </h3>
                <p className="mt-1 text-xs font-medium" style={{ color: era.accentVar }}>
                  {era.subtitle}
                </p>
                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {era.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {era.philosopherIds.slice(0, 5).map((pid) => {
                    const p = PHILOSOPHER_MAP[pid];
                    return p ? (
                      <span
                        key={pid}
                        className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                      >
                        {p.name.split('（')[0]}
                      </span>
                    ) : null;
                  })}
                  {era.philosopherIds.length > 5 && (
                    <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
                      +{era.philosopherIds.length - 5}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-color)] pt-3 text-xs">
                  <span className="text-[var(--text-muted)]">
                    {done === total && total > 0 ? (
                      <span className="inline-flex items-center gap-1 text-[var(--accent-sage)]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> 已全部研读
                      </span>
                    ) : (
                      `进度 ${done}/${total}`
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[var(--accent-gold)]">
                    进入时代 <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Lineage, Comparator & Agora spotlight */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          <Link
            to="/lineage"
            className="card-editorial group flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-0.5 hover:border-[var(--accent-ultramarine)]"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--accent-ultramarine)_14%,transparent)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-ultramarine)]">
                <Network className="h-3.5 w-3.5" /> 全史俯瞰
              </div>
              <h2 className="font-serif-editorial mt-3 text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-ultramarine)]">
                思想谱系图谱
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                在八大时代泳道中一键高亮 49 位哲学家的继承、批判与综合脉络，支持按专题与关系筛选。
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-ultramarine)]">
              打开谱系图 <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>

          <Link
            to="/compare"
            className="card-editorial group flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-0.5 hover:border-[var(--accent-terracotta)]"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--accent-terracotta)_14%,transparent)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-terracotta)]">
                <GitCompareArrows className="h-3.5 w-3.5" /> 跨时空对决
              </div>
              <h2 className="font-serif-editorial mt-3 text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-terracotta)]">
                哲学家横向对比器
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                内置 10 组经典对决预设，也支持任选 2–3 位并排拆解主张、论证、历史交锋与原典金句。
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-terracotta)]">
              开始横向对比 <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>

          <Link
            to="/agora"
            className="card-editorial group flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-0.5 hover:border-[var(--accent-gold)]"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_16%,transparent)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-gold)]">
                <Landmark className="h-3.5 w-3.5" /> 跨时空辩论
              </div>
              <h2 className="font-serif-editorial mt-3 text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                雅典广场 · 对话与辩论
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                内置 4 场离线精选跨时空辩论与产婆术演示；接入自有 API Key 可向任意哲学家实时发问或自由开辩。
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
              步入雅典广场 <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        </div>

        {/* V4.0 Close Reading, Cultural Resonance & Salon Games Triple Spotlight */}
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          <Link
            to="/reader"
            className="card-editorial group flex flex-col justify-between overflow-hidden rounded-3xl border-[var(--accent-terracotta)]/45 bg-[color-mix(in_srgb,var(--accent-terracotta)_6%,var(--bg-surface))] p-6 transition hover:-translate-y-0.5 hover:border-[var(--accent-terracotta)]"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--accent-terracotta)_16%,transparent)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-terracotta)]">
                <BookOpenText className="h-3.5 w-3.5" /> V4.0 全新 · 经典细读室
              </div>
              <h2 className="font-serif-editorial mt-3 text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-terracotta)]">
                12 篇逐段精读 + 自选扩展
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                双语对照 + 逻辑拆骨、原语考据、隐形对手与微检。还支持输入任意书名或主题自动获取精读片段，或离线粘贴原著建档。
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-terracotta)]">
              进入经典细读室 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>

          <Link
            to="/resonance"
            className="card-editorial group flex flex-col justify-between overflow-hidden rounded-3xl border-[var(--accent-gold)]/45 bg-[color-mix(in_srgb,var(--accent-gold)_6%,var(--bg-surface))] p-6 transition hover:-translate-y-0.5 hover:border-[var(--accent-gold)]"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--accent-gold)_16%,transparent)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-gold)]">
                <Sparkles className="h-3.5 w-3.5" /> 文明共振馆
              </div>
              <h2 className="font-serif-editorial mt-3 text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                文 · 艺 · 史 · 科 · 宗 交互解码
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                六轨文明时间轴、5 域演进长卷与 9 篇跨界解码专题，支持画作高清预览与 8 段声乐动机离线试听。
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
              步入文明共振馆 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>

          <Link
            to="/games"
            className="card-editorial group flex flex-col justify-between overflow-hidden rounded-3xl border-[var(--accent-plum)]/40 bg-[color-mix(in_srgb,var(--accent-plum)_5%,var(--bg-surface))] p-6 transition hover:-translate-y-0.5 hover:border-[var(--accent-plum)]"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--accent-plum)_16%,transparent)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-plum)]">
                  <Gamepad2 className="h-3.5 w-3.5" /> 游艺馆
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-gold)]/35 bg-[color-mix(in_srgb,var(--accent-gold)_10%,var(--bg-surface))] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-gold)]">
                  <Award className="h-3 w-3" /> 徽章 {gameStats.badges.length}/6
                </span>
              </div>
              <h2 className="font-serif-editorial mt-3 text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-plum)]">
                4 款人文哲思游戏
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                文明时间线、时空侦探、思想盲猜、雅典执政官——100% 离线可玩，在趣味推理与抉择中巩固思想史。
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-plum)]">
              进入游艺馆 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        </div>
      </section>

      {/* 5 Themes */}
      <section className="border-y border-[var(--border-color)] bg-[var(--bg-subtle)]/45 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ultramarine)]">
                Thematic Tracks · 横向问题专题
              </div>
              <h2 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[var(--text-primary)]">
                五大永恒哲学问题
              </h2>
            </div>
            <Link to="/themes" className="text-sm font-medium text-[var(--accent-ultramarine)] hover:underline">
              查看全部专题演化 →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {THEMES.map((th) => (
              <Link
                key={th.id}
                to={`/themes/${th.id}`}
                className="card-editorial group rounded-2xl p-5 transition hover:-translate-y-0.5"
              >
                <div
                  className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${th.accentVar} 14%, transparent)`,
                    color: th.accentVar,
                  }}
                >
                  <BookOpen className="h-4 w-4" />
                </div>
                <h3 className="font-serif-editorial text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                  {th.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {th.coreQuestion}
                </p>
                <div className="mt-3 text-[11px] font-medium" style={{ color: th.accentVar }}>
                  {th.milestones.length} 个跨时代里程碑 →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship interactive models showcase */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)]">
              Interactive Diagrams · 旗舰视觉模型精选
            </div>
            <h2 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[var(--text-primary)]">
              亲手操控经典哲学框架
            </h2>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {flagshipPhilosophers.map((p) => (
            <Link
              key={p.id}
              to={`/philosopher/${p.id}`}
              className="card-editorial group rounded-2xl p-5 transition hover:-translate-y-0.5 hover:border-[var(--accent-gold)]/60"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 font-medium text-[var(--accent-gold)]">
                  <Sparkles className="h-3.5 w-3.5" /> 交互模型
                </span>
                <span className="text-[var(--text-muted)]">{p.years}</span>
              </div>
              <h3 className="font-serif-editorial mt-2.5 text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                {p.name} · {p.flagshipDiagramTitle?.split('：')[0]}
              </h3>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {p.tagline}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Thought Experiments teaser */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="card-editorial overflow-hidden rounded-3xl p-6 sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-color)] pb-6">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-terracotta)]">
                Thought Experiment Lab · 思想实验工坊
              </div>
              <h2 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[var(--text-primary)]">
                在两难选择里发现你的哲学立场
              </h2>
            </div>
            <Link
              to="/experiments"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-gold)] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
            >
              全部 10 场实验 <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {THOUGHT_EXPERIMENTS.slice(0, 4).map((exp) => {
              const done = Boolean(experimentResults[exp.id]);
              return (
                <Link
                  key={exp.id}
                  to={`/experiments/${exp.id}`}
                  className="subtle-surface group rounded-2xl p-4 transition hover:border-[var(--accent-gold)]"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-[var(--accent-terracotta)]">{exp.category}</span>
                    <span className="text-[var(--text-muted)]">
                      {done ? '✓ 已完成' : exp.difficulty}
                    </span>
                  </div>
                  <h3 className="font-serif-editorial mt-2 text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                    {exp.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {exp.hook}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
