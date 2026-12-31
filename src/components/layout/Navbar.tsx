import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Bookmark,
  BookMarked,
  BookOpenText,
  BookText,
  Cloud,
  Compass,
  FlaskConical,
  Gamepad2,
  GitCompareArrows,
  Landmark,
  Moon,
  Network,
  RefreshCw,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import { PHILOSOPHERS } from '../../data/philosophers';
import { AmbientAudioControl } from './AmbientAudioControl';

export const Navbar: React.FC = () => {
  const {
    theme,
    toggleTheme,
    setSearchOpen,
    setDrawerOpen,
    setSyncOpen,
    syncState,
    completedPhilosophers,
    bookmarkedPhilosophers,
    bookmarkedTerms,
    bookmarkedQuotes,
  } = useStudy();

  const savedCount =
    bookmarkedPhilosophers.length + bookmarkedTerms.length + bookmarkedQuotes.length;

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-1.5 py-1.5 text-[12px] font-medium transition 2xl:px-2 2xl:text-[13px] ${
      isActive
        ? 'bg-[color-mix(in_srgb,var(--accent-terracotta)_12%,transparent)] text-[var(--accent-terracotta)]'
        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `shrink-0 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium transition ${
      isActive
        ? 'bg-[color-mix(in_srgb,var(--accent-terracotta)_14%,transparent)] text-[var(--accent-terracotta)]'
        : 'text-[var(--text-secondary)]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-color)] bg-[var(--bg-page)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="font-serif-editorial flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent-gold)]/40 bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] text-lg font-bold text-[var(--accent-gold)]">
            Φ
          </span>
          <div className="leading-tight">
            <div className="font-serif-editorial text-base font-bold tracking-wide text-[var(--text-primary)]">
              爱智之径
            </div>
            <div className="text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
              Sophia · V5.0
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="主导航">
          <NavLink to="/" end className={linkClass}>
            <Compass className="h-3.5 w-3.5" /> 脉络
          </NavLink>
          <NavLink to="/lineage" className={linkClass}>
            <Network className="h-3.5 w-3.5" /> 谱系
          </NavLink>
          <NavLink to="/compare" className={linkClass}>
            <GitCompareArrows className="h-3.5 w-3.5" /> 对比
          </NavLink>
          <NavLink to="/themes" className={linkClass}>
            <BookText className="h-3.5 w-3.5" /> 专题
          </NavLink>
          <NavLink to="/resonance" className={linkClass}>
            <Sparkles className="h-3.5 w-3.5" /> 共振
          </NavLink>
          <NavLink to="/reader" className={linkClass}>
            <BookOpenText className="h-3.5 w-3.5" /> 细读
          </NavLink>
          <NavLink to="/experiments" className={linkClass}>
            <FlaskConical className="h-3.5 w-3.5" /> 实验
          </NavLink>
          <NavLink to="/games" className={linkClass}>
            <Gamepad2 className="h-3.5 w-3.5" /> 游艺
          </NavLink>
          <NavLink to="/agora" className={linkClass}>
            <Landmark className="h-3.5 w-3.5" /> 广场
          </NavLink>
          <NavLink to="/glossary" className={linkClass}>
            <BookText className="h-3.5 w-3.5" /> 词典
          </NavLink>
          <NavLink to="/review" className={linkClass}>
            <BookMarked className="h-3.5 w-3.5" /> 书房
          </NavLink>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            aria-label="打开全局搜索"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">搜索</span>
            <kbd className="hidden rounded border border-[var(--border-color)] bg-[var(--bg-subtle)] px-1 py-0.5 text-[10px] text-[var(--text-muted)] xl:inline">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setSyncOpen(true)}
            className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--accent-ultramarine)] hover:text-[var(--accent-ultramarine)]"
            aria-label="跨设备端到端加密云同步"
            title={
              syncState.status === 'synced'
                ? `已同步至云端空间：${syncState.spaceName}`
                : syncState.status === 'syncing'
                  ? '正在加密同步…'
                  : syncState.status === 'error'
                    ? '云同步异常，点击查看'
                    : '跨设备端到端加密云同步'
            }
          >
            {syncState.status === 'syncing' ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin text-[var(--accent-ultramarine)]" />
            ) : (
              <Cloud className="h-3.5 w-3.5" />
            )}
            {syncState.status === 'synced' && (
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[var(--accent-sage)]" />
            )}
            {syncState.status === 'error' && (
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[var(--accent-terracotta)]" />
            )}
            {syncState.status === 'idle' && (
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[var(--accent-gold)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            title="学习进度与收藏（含备份导入导出）"
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{completedPhilosophers.length}/{PHILOSOPHERS.length}</span>
            {savedCount > 0 && (
              <span className="rounded-full bg-[var(--accent-terracotta)] px-1.5 py-0 text-[10px] text-white">
                {savedCount}
              </span>
            )}
          </button>

          <AmbientAudioControl />

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            aria-label={theme === 'dark' ? '切换为日间典藏模式' : '切换为夜间护眼模式'}
            title={theme === 'dark' ? '切换日间模式' : '切换夜间模式'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / tablet secondary nav */}
      <nav
        className="flex items-center justify-between gap-1 overflow-x-auto border-t border-[var(--border-color)] px-3 py-1.5 xl:hidden"
        aria-label="移动端导航"
      >
        <NavLink to="/" end className={mobileLinkClass}>脉络</NavLink>
        <NavLink to="/lineage" className={mobileLinkClass}>谱系</NavLink>
        <NavLink to="/compare" className={mobileLinkClass}>对比</NavLink>
        <NavLink to="/themes" className={mobileLinkClass}>专题</NavLink>
        <NavLink to="/resonance" className={mobileLinkClass}>共振</NavLink>
        <NavLink to="/reader" className={mobileLinkClass}>细读</NavLink>
        <NavLink to="/experiments" className={mobileLinkClass}>实验</NavLink>
        <NavLink to="/games" className={mobileLinkClass}>游艺</NavLink>
        <NavLink to="/agora" className={mobileLinkClass}>广场</NavLink>
        <NavLink to="/glossary" className={mobileLinkClass}>词典</NavLink>
        <NavLink to="/review" className={mobileLinkClass}>书房</NavLink>
      </nav>
    </header>
  );
};
