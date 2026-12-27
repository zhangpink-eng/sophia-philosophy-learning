import React, { useState } from 'react';
import { Clock, Compass, Crown, Gamepad2, Search, Sparkles, Trophy } from 'lucide-react';
import { ACHIEVEMENT_BADGES } from '../data/gamesData';
import { useStudy } from '../context/StudyContext';
import { ChronoLineGame } from '../components/games/ChronoLineGame';
import { EchoDetectiveGame } from '../components/games/EchoDetectiveGame';
import { PhilosopherDeduceGame } from '../components/games/PhilosopherDeduceGame';
import { ArchonReignsGame } from '../components/games/ArchonReignsGame';

type GameId = 'chrono' | 'detective' | 'deduce' | 'archon';

const GAMES: { id: GameId; title: string; sub: string; badge: string }[] = [
  { id: 'chrono', title: '文明时间线', sub: '排排坐：哲·文·史·科·宗排序', badge: '历史直觉' },
  { id: 'detective', title: '时空侦探', sub: '从名著、电影与科学线索猜真身', badge: '跨界联想' },
  { id: 'deduce', title: '思想盲猜', sub: '六问锁定 49 位中的每日一哲', badge: '逻辑排除' },
  { id: 'archon', title: '雅典执政官', sub: '平衡理性、自由、秩序与意义', badge: '文明策略' },
];

const BADGE_ICON = (icon: string) => {
  switch (icon) {
    case 'clock': return <Clock className="h-4 w-4" />;
    case 'search': return <Search className="h-4 w-4" />;
    case 'compass': return <Compass className="h-4 w-4" />;
    case 'crown': return <Crown className="h-4 w-4" />;
    case 'sparkles': return <Sparkles className="h-4 w-4" />;
    default: return <Trophy className="h-4 w-4" />;
  }
};

export const GamesPage: React.FC = () => {
  const { gameStats } = useStudy();
  const [active, setActive] = useState<GameId>('chrono');

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)]">
            <Gamepad2 className="h-4 w-4" /> Salon Games · V3.0 人文游艺馆
          </div>
          <h1 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            哲思游艺馆
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            把文学、历史、科学、宗教与哲学编织成 4 款典雅轻量游戏——在排序、推理、排除与治国抉择中让思想自然长进记忆里。
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="subtle-surface rounded-xl px-3 py-1.5">
            时间线最佳：<strong>{gameStats.chronoBest}/8</strong>
          </span>
          <span className="subtle-surface rounded-xl px-3 py-1.5">
            侦探最佳：<strong>{gameStats.detectiveBest}</strong>
          </span>
          <span className="subtle-surface rounded-xl px-3 py-1.5">
            盲猜通关：<strong>{gameStats.deduceWins}</strong>
          </span>
          <span className="subtle-surface rounded-xl px-3 py-1.5">
            执政通关：<strong>{gameStats.archonWins}</strong>
          </span>
        </div>
      </div>

      {/* Achievement badges shelf */}
      <section className="card-editorial space-y-3 rounded-2xl p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[var(--accent-gold)]">
            爱智徽章柜（已解锁 {gameStats.badges.length} / {ACHIEVEMENT_BADGES.length}）
          </span>
          <span className="text-[var(--text-muted)]">成绩与徽章自动保存在本地浏览器并支持 JSON 备份</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {ACHIEVEMENT_BADGES.map((b) => {
            const unlocked = gameStats.badges.includes(b.id);
            return (
              <div
                key={b.id}
                className="rounded-xl border p-3 text-center transition"
                style={{
                  backgroundColor: unlocked
                    ? 'color-mix(in srgb, var(--accent-gold) 14%, var(--bg-surface))'
                    : 'var(--bg-page)',
                  borderColor: unlocked ? 'var(--accent-gold)' : 'var(--border-color)',
                  opacity: unlocked ? 1 : 0.55,
                }}
              >
                <div
                  className="mx-auto inline-flex h-8 w-8 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: unlocked ? 'var(--accent-gold)' : 'var(--bg-subtle)',
                    color: unlocked ? '#fff' : 'var(--text-muted)',
                  }}
                >
                  {BADGE_ICON(b.icon)}
                </div>
                <div className="mt-1.5 text-xs font-bold text-[var(--text-primary)]">{b.title}</div>
                <div className="mt-0.5 text-[10px] leading-snug text-[var(--text-secondary)]">
                  {b.subtitle}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Game selector cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {GAMES.map((g) => {
          const isAct = active === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setActive(g.id)}
              className="card-editorial rounded-2xl p-4 text-left transition hover:-translate-y-0.5"
              style={{
                borderColor: isAct ? 'var(--accent-terracotta)' : undefined,
                backgroundColor: isAct
                  ? 'color-mix(in srgb, var(--accent-terracotta) 9%, var(--bg-surface))'
                  : undefined,
              }}
            >
              <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-terracotta)]">
                {g.badge}
              </div>
              <div className="font-serif-editorial mt-1 text-lg font-bold text-[var(--text-primary)]">
                {g.title}
              </div>
              <div className="mt-1 text-xs text-[var(--text-secondary)]">{g.sub}</div>
            </button>
          );
        })}
      </div>

      {/* Active game arena */}
      <div>
        {active === 'chrono' && <ChronoLineGame />}
        {active === 'detective' && <EchoDetectiveGame />}
        {active === 'deduce' && <PhilosopherDeduceGame />}
        {active === 'archon' && <ArchonReignsGame />}
      </div>
    </div>
  );
};
