import React, { Suspense, lazy } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { StudyProvider } from './context/StudyContext';
import { Navbar } from './components/layout/Navbar';
import { GlobalSearchModal } from './components/layout/GlobalSearchModal';
import { BookmarksDrawer } from './components/layout/BookmarksDrawer';
import { CloudSyncModal } from './components/layout/CloudSyncModal';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const EraPage = lazy(() => import('./pages/EraPage').then((m) => ({ default: m.EraPage })));
const PhilosopherPage = lazy(() =>
  import('./pages/PhilosopherPage').then((m) => ({ default: m.PhilosopherPage })),
);
const ThemesPage = lazy(() => import('./pages/ThemesPage').then((m) => ({ default: m.ThemesPage })));
const ExperimentsPage = lazy(() =>
  import('./pages/ExperimentsPage').then((m) => ({ default: m.ExperimentsPage })),
);
const GlossaryPage = lazy(() =>
  import('./pages/GlossaryPage').then((m) => ({ default: m.GlossaryPage })),
);
const ComparePage = lazy(() =>
  import('./pages/ComparePage').then((m) => ({ default: m.ComparePage })),
);
const LineagePage = lazy(() =>
  import('./pages/LineagePage').then((m) => ({ default: m.LineagePage })),
);
const ReviewPage = lazy(() =>
  import('./pages/ReviewPage').then((m) => ({ default: m.ReviewPage })),
);
const AgoraPage = lazy(() =>
  import('./pages/AgoraPage').then((m) => ({ default: m.AgoraPage })),
);
const GamesPage = lazy(() =>
  import('./pages/GamesPage').then((m) => ({ default: m.GamesPage })),
);
const ResonancePage = lazy(() =>
  import('./pages/ResonancePage').then((m) => ({ default: m.ResonancePage })),
);
const ReaderPage = lazy(() =>
  import('./pages/ReaderPage').then((m) => ({ default: m.ReaderPage })),
);

const PageLoader: React.FC = () => (
  <div className="mx-auto flex min-h-[55vh] max-w-4xl items-center justify-center px-4">
    <div className="flex flex-col items-center gap-3 text-[var(--text-muted)]">
      <span className="font-serif-editorial flex h-11 w-11 animate-pulse items-center justify-center rounded-2xl border border-[var(--accent-gold)]/40 bg-[color-mix(in_srgb,var(--accent-gold)_10%,var(--bg-surface))] text-xl font-bold text-[var(--accent-gold)]">
        Φ
      </span>
      <span className="text-xs tracking-widest">正在展开思想卷帙…</span>
    </div>
  </div>
);

const Footer: React.FC = () => (
  <footer className="border-t border-[var(--border-color)] py-10 text-center text-xs text-[var(--text-muted)]">
    <div className="mx-auto max-w-6xl space-y-1.5 px-4">
      <div className="font-serif-editorial text-sm font-semibold text-[var(--text-secondary)]">
        爱智之径 · Sophia — 西方哲学史交互学习系统 V5.5
      </div>
      <p>
        8 大时代 · 49 位哲学家 · 论证拆弹沙盒（8 场）· 经典细读室（22 篇 + 概念 X 光电子书工作台）· 文明共振馆（文/艺/史/政/经/地/科/宗 + 迁徙星图）
      </p>
      <p>纯前端离线可用 · Flow Music 场景配乐与自然人声朗读 · 端到端加密跨端云同步 · 与《道枢》东西方双璧互鉴 · 按 ⌘K 随时检索</p>
    </div>
  </footer>
);

export const App: React.FC = () => {
  return (
    <StudyProvider>
      <HashRouter>
        <div className="paper-backdrop flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/era/:eraId" element={<EraPage />} />
                <Route path="/philosopher/:id" element={<PhilosopherPage />} />
                <Route path="/themes" element={<ThemesPage />} />
                <Route path="/themes/:themeId" element={<ThemesPage />} />
                <Route path="/resonance" element={<ResonancePage />} />
                <Route path="/resonance/:decoderId" element={<ResonancePage />} />
                <Route path="/reader" element={<ReaderPage />} />
                <Route path="/reader/:readingId" element={<ReaderPage />} />
                <Route path="/lineage" element={<LineagePage />} />
                <Route path="/compare" element={<ComparePage />} />
                <Route path="/experiments" element={<ExperimentsPage />} />
                <Route path="/experiments/:expId" element={<ExperimentsPage />} />
                <Route path="/sandbox" element={<ExperimentsPage defaultMode="sandbox" />} />
                <Route path="/glossary" element={<GlossaryPage />} />
                <Route path="/review" element={<ReviewPage />} />
                <Route path="/agora" element={<AgoraPage />} />
                <Route path="/games" element={<GamesPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <GlobalSearchModal />
          <BookmarksDrawer />
          <CloudSyncModal />
        </div>
      </HashRouter>
    </StudyProvider>
  );
};

export default App;
