import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { ERAS } from '../data/eras';
import { PHILOSOPHER_MAP } from '../data/philosophers';
import { GLOSSARY_MAP } from '../data/glossary';
import { EXPERIMENT_MAP } from '../data/experiments';
import type { ClassicReading, GameStats, ReadingAnnotation } from '../types/philosophy';
import {
  clearSyncProfile,
  createSyncProfile,
  deleteRemoteSophiaVault,
  loadSyncProfile,
  saveSyncProfile,
  syncSophiaVault,
  type SyncProfile,
  type SyncStatus,
} from '../services/cloudSync';

export interface QuoteBookmark {
  id: string;
  philosopherId: string;
  philosopherName: string;
  chinese: string;
  source: string;
}

export interface ExperimentResultRecord {
  profileId: string;
  completedAt: number;
}

export interface NoteRecord {
  text: string;
  updatedAt: number;
}

export interface FlashcardProgressRecord {
  intervalDays: number;
  nextReviewAt: number;
  reviews: number;
}

interface StudyState {
  completedPhilosophers: string[];
  bookmarkedPhilosophers: string[];
  bookmarkedTerms: string[];
  bookmarkedQuotes: QuoteBookmark[];
  experimentResults: Record<string, ExperimentResultRecord>;
  notes: Record<string, NoteRecord>;
  solvedQuizzes: string[];
  flashcardProgress: Record<string, FlashcardProgressRecord>;
  completedReadings: string[];
  readingAnnotations: Record<string, ReadingAnnotation>;
  customReadings: ClassicReading[];
  gameStats: GameStats;
  theme: 'light' | 'dark';
}

interface GameResultInput {
  game: 'chrono' | 'detective' | 'deduce' | 'archon';
  score: number;
  endingId?: string;
  won?: boolean;
}

interface ImportResult {
  ok: boolean;
  message: string;
}

export interface SyncUIState {
  status: SyncStatus;
  spaceName: string;
  lastSyncedAt: number | null;
  lastRevision: number;
  error: string | null;
  includeAiConfig: boolean;
}

interface StudyContextValue extends StudyState {
  togglePhilosopherComplete: (id: string) => void;
  togglePhilosopherBookmark: (id: string) => void;
  toggleTermBookmark: (id: string) => void;
  toggleQuoteBookmark: (quote: QuoteBookmark) => void;
  recordExperimentResult: (expId: string, profileId: string) => void;
  saveNote: (philosopherId: string, text: string) => void;
  markQuizSolved: (quizId: string) => void;
  reviewFlashcard: (cardId: string, rating: 'again' | 'good' | 'easy') => void;
  toggleReadingComplete: (readingId: string) => void;
  saveReadingAnnotation: (annotationKey: string, text: string) => void;
  addCustomReading: (reading: ClassicReading) => void;
  updateCustomReading: (reading: ClassicReading) => void;
  deleteCustomReading: (readingId: string) => void;
  recordGameResult: (input: GameResultInput) => void;
  toggleTheme: () => void;
  exportStudyData: () => string;
  importStudyData: (raw: string) => ImportResult;
  exportNotesMarkdown: () => string;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  syncOpen: boolean;
  setSyncOpen: (open: boolean) => void;
  syncState: SyncUIState;
  connectCloudSync: (
    spaceName: string,
    passphrase: string,
    includeAiConfig: boolean,
  ) => Promise<ImportResult>;
  syncCloudNow: () => Promise<ImportResult>;
  disconnectCloudSync: () => void;
  setCloudIncludeAiConfig: (enabled: boolean) => void;
  deleteCloudVault: () => Promise<ImportResult>;
}

const STORAGE_KEY = 'sophia_study_state_v1';
const THEME_KEY = 'sophia_theme';

const DEFAULT_GAME_STATS: GameStats = {
  chronoBest: 0,
  detectiveBest: 0,
  deduceWins: 0,
  archonWins: 0,
  archonEndings: [],
  playedGames: [],
  badges: [],
};

const DEFAULT_STATE: StudyState = {
  completedPhilosophers: [],
  bookmarkedPhilosophers: [],
  bookmarkedTerms: [],
  bookmarkedQuotes: [],
  experimentResults: {},
  notes: {},
  solvedQuizzes: [],
  flashcardProgress: {},
  completedReadings: [],
  readingAnnotations: {},
  customReadings: [],
  gameStats: DEFAULT_GAME_STATS,
  theme: 'light',
};

const StudyContext = createContext<StudyContextValue | null>(null);

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StudyState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const savedTheme = localStorage.getItem(THEME_KEY);
      const parsed = raw ? (JSON.parse(raw) as Partial<StudyState>) : {};
      return {
        completedPhilosophers: Array.isArray(parsed.completedPhilosophers) ? parsed.completedPhilosophers : [],
        bookmarkedPhilosophers: Array.isArray(parsed.bookmarkedPhilosophers) ? parsed.bookmarkedPhilosophers : [],
        bookmarkedTerms: Array.isArray(parsed.bookmarkedTerms) ? parsed.bookmarkedTerms : [],
        bookmarkedQuotes: Array.isArray(parsed.bookmarkedQuotes) ? parsed.bookmarkedQuotes : [],
        experimentResults:
          parsed.experimentResults && typeof parsed.experimentResults === 'object'
            ? parsed.experimentResults
            : {},
        notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
        solvedQuizzes: Array.isArray(parsed.solvedQuizzes) ? parsed.solvedQuizzes : [],
        flashcardProgress:
          parsed.flashcardProgress && typeof parsed.flashcardProgress === 'object'
            ? parsed.flashcardProgress
            : {},
        completedReadings: Array.isArray(parsed.completedReadings) ? parsed.completedReadings : [],
        readingAnnotations:
          parsed.readingAnnotations && typeof parsed.readingAnnotations === 'object'
            ? parsed.readingAnnotations
            : {},
        customReadings: Array.isArray(parsed.customReadings) ? parsed.customReadings : [],
        gameStats:
          parsed.gameStats && typeof parsed.gameStats === 'object'
            ? {
                chronoBest: typeof parsed.gameStats.chronoBest === 'number' ? parsed.gameStats.chronoBest : 0,
                detectiveBest: typeof parsed.gameStats.detectiveBest === 'number' ? parsed.gameStats.detectiveBest : 0,
                deduceWins: typeof parsed.gameStats.deduceWins === 'number' ? parsed.gameStats.deduceWins : 0,
                archonWins: typeof parsed.gameStats.archonWins === 'number' ? parsed.gameStats.archonWins : 0,
                archonEndings: Array.isArray(parsed.gameStats.archonEndings) ? parsed.gameStats.archonEndings : [],
                playedGames: Array.isArray(parsed.gameStats.playedGames) ? parsed.gameStats.playedGames : [],
                badges: Array.isArray(parsed.gameStats.badges) ? parsed.gameStats.badges : [],
              }
            : DEFAULT_GAME_STATS,
        theme: savedTheme === 'dark' ? 'dark' : 'light',
      };
    } catch {
      return DEFAULT_STATE;
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [syncOpen, setSyncOpen] = useState(false);

  const [syncProfile, setSyncProfile] = useState<SyncProfile | null>(() => loadSyncProfile());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() =>
    loadSyncProfile() ? 'idle' : 'disconnected',
  );
  const [syncError, setSyncError] = useState<string | null>(null);

  const stateRef = useRef<StudyState>(state);
  const syncProfileRef = useRef<SyncProfile | null>(syncProfile);
  const isHydratingRef = useRef(false);
  const isSyncingRef = useRef(false);
  const hasMountedRef = useRef(false);
  const debounceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    syncProfileRef.current = syncProfile;
  }, [syncProfile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem(THEME_KEY, state.theme);
    } catch {
      // ignore storage errors
    }
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state]);

  const performSyncWithProfile = useCallback(async (profile: SyncProfile): Promise<ImportResult> => {
    if (isSyncingRef.current) {
      return { ok: false, message: '同步正在进行中，请稍候。' };
    }
    isSyncingRef.current = true;
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const result = await syncSophiaVault(profile, stateRef.current);
      const updatedProfile: SyncProfile = {
        ...profile,
        lastRevision: result.revision,
        lastSyncedAt: result.updatedAt,
      };
      saveSyncProfile(updatedProfile);
      setSyncProfile(updatedProfile);
      syncProfileRef.current = updatedProfile;

      isHydratingRef.current = true;
      setState(result.mergedState);
      stateRef.current = result.mergedState;
      window.setTimeout(() => {
        isHydratingRef.current = false;
      }, 0);

      setSyncStatus('synced');
      const aiNote = result.appliedRemoteAiConfig ? '（已同步远端 AI 配置）' : '';
      return {
        ok: true,
        message: result.pushed
          ? `同步完成（v${result.revision}），本地与云端已无损合并并上传${aiNote}。`
          : `已是最新（v${result.revision}），已无损拉取并合并云端数据${aiNote}。`,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : '云同步失败，请稍后重试。';
      setSyncStatus('error');
      setSyncError(msg);
      return { ok: false, message: msg };
    } finally {
      isSyncingRef.current = false;
    }
  }, []);

  const connectCloudSync = useCallback(
    async (
      spaceName: string,
      passphrase: string,
      includeAiConfig: boolean,
    ): Promise<ImportResult> => {
      setSyncStatus('syncing');
      setSyncError(null);
      try {
        const profile = await createSyncProfile(spaceName, passphrase, includeAiConfig);
        const res = await performSyncWithProfile(profile);
        if (!res.ok) {
          setSyncStatus('disconnected');
          setSyncProfile(null);
          syncProfileRef.current = null;
          clearSyncProfile();
        }
        return res;
      } catch (err) {
        const msg = err instanceof Error ? err.message : '连接云同步失败。';
        setSyncStatus('disconnected');
        setSyncError(msg);
        return { ok: false, message: msg };
      }
    },
    [performSyncWithProfile],
  );

  const syncCloudNow = useCallback(async (): Promise<ImportResult> => {
    const profile = syncProfileRef.current;
    if (!profile) {
      return { ok: false, message: '尚未连接云同步空间。' };
    }
    return performSyncWithProfile(profile);
  }, [performSyncWithProfile]);

  const disconnectCloudSync = useCallback(() => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    clearSyncProfile();
    setSyncProfile(null);
    syncProfileRef.current = null;
    setSyncStatus('disconnected');
    setSyncError(null);
  }, []);

  const setCloudIncludeAiConfig = useCallback((enabled: boolean) => {
    setSyncProfile((prev) => {
      if (!prev) return null;
      const next = { ...prev, includeAiConfig: enabled };
      saveSyncProfile(next);
      syncProfileRef.current = next;
      return next;
    });
  }, []);

  const deleteCloudVault = useCallback(async (): Promise<ImportResult> => {
    const profile = syncProfileRef.current;
    if (!profile) {
      return { ok: false, message: '尚未连接云同步空间。' };
    }
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      await deleteRemoteSophiaVault(profile);
      clearSyncProfile();
      setSyncProfile(null);
      syncProfileRef.current = null;
      setSyncStatus('disconnected');
      return { ok: true, message: '已删除云端密文副本并断开本机连接，本地数据完整保留。' };
    } catch (err) {
      const msg = err instanceof Error ? err.message : '删除云端副本失败。';
      setSyncStatus('error');
      setSyncError(msg);
      return { ok: false, message: msg };
    }
  }, []);

  // Auto-pull once on mount if connected
  useEffect(() => {
    if (syncProfileRef.current) {
      void performSyncWithProfile(syncProfileRef.current);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-push debounced 2.5s after local state mutations
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (isHydratingRef.current) return;
    if (!syncProfileRef.current) return;
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = window.setTimeout(() => {
      debounceTimerRef.current = null;
      if (syncProfileRef.current && !isSyncingRef.current) {
        void performSyncWithProfile(syncProfileRef.current);
      }
    }, 2500);
    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, [state, performSyncWithProfile]);

  // Auto-pull when returning to tab if >= 30s since last sync
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState !== 'visible') return;
      const profile = syncProfileRef.current;
      if (!profile || isSyncingRef.current) return;
      const elapsed = Date.now() - (profile.lastSyncedAt ?? 0);
      if (elapsed >= 30000) {
        void performSyncWithProfile(profile);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [performSyncWithProfile]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setDrawerOpen(false);
        setSyncOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleInList = (list: string[], id: string) =>
    list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

  const togglePhilosopherComplete = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      completedPhilosophers: toggleInList(s.completedPhilosophers, id),
    }));
  }, []);

  const togglePhilosopherBookmark = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      bookmarkedPhilosophers: toggleInList(s.bookmarkedPhilosophers, id),
    }));
  }, []);

  const toggleTermBookmark = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      bookmarkedTerms: toggleInList(s.bookmarkedTerms, id),
    }));
  }, []);

  const toggleQuoteBookmark = useCallback((quote: QuoteBookmark) => {
    setState((s) => ({
      ...s,
      bookmarkedQuotes: s.bookmarkedQuotes.some((q) => q.id === quote.id)
        ? s.bookmarkedQuotes.filter((q) => q.id !== quote.id)
        : [quote, ...s.bookmarkedQuotes],
    }));
  }, []);

  const recordExperimentResult = useCallback((expId: string, profileId: string) => {
    setState((s) => ({
      ...s,
      experimentResults: {
        ...s.experimentResults,
        [expId]: { profileId, completedAt: Date.now() },
      },
    }));
  }, []);

  const saveNote = useCallback((philosopherId: string, text: string) => {
    setState((s) => {
      const nextNotes = { ...s.notes };
      if (text.trim() === '') {
        delete nextNotes[philosopherId];
      } else {
        nextNotes[philosopherId] = { text, updatedAt: Date.now() };
      }
      return { ...s, notes: nextNotes };
    });
  }, []);

  const markQuizSolved = useCallback((quizId: string) => {
    setState((s) => ({
      ...s,
      solvedQuizzes: s.solvedQuizzes.includes(quizId)
        ? s.solvedQuizzes
        : [...s.solvedQuizzes, quizId],
    }));
  }, []);

  const reviewFlashcard = useCallback((cardId: string, rating: 'again' | 'good' | 'easy') => {
    setState((s) => {
      const prev = s.flashcardProgress[cardId];
      const baseDays =
        rating === 'again' ? 1 : rating === 'good' ? (prev ? Math.max(3, Math.round(prev.intervalDays * 1.8)) : 3) : (prev ? Math.max(7, Math.round(prev.intervalDays * 2.5)) : 7);
      return {
        ...s,
        flashcardProgress: {
          ...s.flashcardProgress,
          [cardId]: {
            intervalDays: baseDays,
            nextReviewAt: Date.now() + baseDays * 24 * 60 * 60 * 1000,
            reviews: (prev?.reviews ?? 0) + 1,
          },
        },
      };
    });
  }, []);

  const toggleReadingComplete = useCallback((readingId: string) => {
    setState((s) => ({
      ...s,
      completedReadings: toggleInList(s.completedReadings, readingId),
    }));
  }, []);

  const saveReadingAnnotation = useCallback((annotationKey: string, text: string) => {
    setState((s) => {
      const next = { ...s.readingAnnotations };
      if (text.trim() === '') {
        delete next[annotationKey];
      } else {
        next[annotationKey] = { text, updatedAt: Date.now() };
      }
      return { ...s, readingAnnotations: next };
    });
  }, []);

  const addCustomReading = useCallback((reading: ClassicReading) => {
    setState((s) => ({
      ...s,
      customReadings: [reading, ...s.customReadings.filter((r) => r.id !== reading.id)],
    }));
  }, []);

  const updateCustomReading = useCallback((reading: ClassicReading) => {
    setState((s) => ({
      ...s,
      customReadings: s.customReadings.map((r) => (r.id === reading.id ? reading : r)),
    }));
  }, []);

  const deleteCustomReading = useCallback((readingId: string) => {
    setState((s) => {
      const nextAnnotations = { ...s.readingAnnotations };
      const prefix = `${readingId}::`;
      Object.keys(nextAnnotations).forEach((k) => {
        if (k.startsWith(prefix)) delete nextAnnotations[k];
      });
      return {
        ...s,
        customReadings: s.customReadings.filter((r) => r.id !== readingId),
        completedReadings: s.completedReadings.filter((id) => id !== readingId),
        readingAnnotations: nextAnnotations,
      };
    });
  }, []);

  const recordGameResult = useCallback((input: GameResultInput) => {
    setState((s) => {
      const prev = s.gameStats;
      const playedGames = prev.playedGames.includes(input.game)
        ? prev.playedGames
        : [...prev.playedGames, input.game];
      const chronoBest =
        input.game === 'chrono' ? Math.max(prev.chronoBest, input.score) : prev.chronoBest;
      const detectiveBest =
        input.game === 'detective' ? Math.max(prev.detectiveBest, input.score) : prev.detectiveBest;
      const deduceWins =
        input.game === 'deduce' && input.score > 0 ? prev.deduceWins + 1 : prev.deduceWins;
      const archonWins =
        input.game === 'archon' && input.won ? prev.archonWins + 1 : prev.archonWins;
      const archonEndings =
        input.game === 'archon' && input.endingId && !prev.archonEndings.includes(input.endingId)
          ? [...prev.archonEndings, input.endingId]
          : prev.archonEndings;

      const badges = new Set(prev.badges);
      if (chronoBest >= 6) badges.add('chrono-keeper');
      if (detectiveBest >= 350) badges.add('echo-detective');
      if (deduceWins >= 1) badges.add('six-questions');
      if (archonWins >= 1) badges.add('balanced-archon');
      if (playedGames.length >= 4) badges.add('polymath-explorer');
      if (
        badges.has('chrono-keeper') &&
        badges.has('echo-detective') &&
        badges.has('six-questions') &&
        badges.has('balanced-archon')
      ) {
        badges.add('philosopher-king');
      }

      return {
        ...s,
        gameStats: {
          chronoBest,
          detectiveBest,
          deduceWins,
          archonWins,
          archonEndings,
          playedGames,
          badges: Array.from(badges),
        },
      };
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setState((s) => ({
      ...s,
      theme: s.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const exportStudyData = useCallback(() => {
    return JSON.stringify(
      {
        app: 'sophia-philosophy-learning',
        version: '4.0',
        exportedAt: new Date().toISOString(),
        data: state,
      },
      null,
      2,
    );
  }, [state]);

  const importStudyData = useCallback((raw: string): ImportResult => {
    try {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      const payload = (
        parsed && typeof parsed.data === 'object' && parsed.data !== null ? parsed.data : parsed
      ) as Record<string, unknown>;

      if (
        !Array.isArray(payload.completedPhilosophers) &&
        !Array.isArray(payload.bookmarkedPhilosophers) &&
        !Array.isArray(payload.bookmarkedTerms) &&
        !Array.isArray(payload.bookmarkedQuotes) &&
        typeof payload.notes !== 'object'
      ) {
        return { ok: false, message: '备份文件格式无效：未找到有效的研读进度字段。' };
      }

      const safeStringArr = (v: unknown) =>
        Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];

      const safeQuotes = Array.isArray(payload.bookmarkedQuotes)
        ? payload.bookmarkedQuotes.filter(
            (q): q is QuoteBookmark =>
              Boolean(q) &&
              typeof q === 'object' &&
              typeof (q as QuoteBookmark).id === 'string' &&
              typeof (q as QuoteBookmark).chinese === 'string' &&
              typeof (q as QuoteBookmark).philosopherId === 'string',
          )
        : [];

      const safeExpResults: Record<string, ExperimentResultRecord> = {};
      if (payload.experimentResults && typeof payload.experimentResults === 'object') {
        for (const [k, val] of Object.entries(payload.experimentResults as Record<string, unknown>)) {
          if (val && typeof val === 'object' && typeof (val as ExperimentResultRecord).profileId === 'string') {
            safeExpResults[k] = {
              profileId: (val as ExperimentResultRecord).profileId,
              completedAt:
                typeof (val as ExperimentResultRecord).completedAt === 'number'
                  ? (val as ExperimentResultRecord).completedAt
                  : Date.now(),
            };
          }
        }
      }

      const safeNotes: Record<string, NoteRecord> = {};
      if (payload.notes && typeof payload.notes === 'object') {
        for (const [k, val] of Object.entries(payload.notes as Record<string, unknown>)) {
          if (val && typeof val === 'object' && typeof (val as NoteRecord).text === 'string') {
            safeNotes[k] = {
              text: (val as NoteRecord).text,
              updatedAt:
                typeof (val as NoteRecord).updatedAt === 'number'
                  ? (val as NoteRecord).updatedAt
                  : Date.now(),
            };
          }
        }
      }

      const safeFlash: Record<string, FlashcardProgressRecord> = {};
      if (payload.flashcardProgress && typeof payload.flashcardProgress === 'object') {
        for (const [k, val] of Object.entries(payload.flashcardProgress as Record<string, unknown>)) {
          if (val && typeof val === 'object' && typeof (val as FlashcardProgressRecord).intervalDays === 'number') {
            safeFlash[k] = {
              intervalDays: (val as FlashcardProgressRecord).intervalDays,
              nextReviewAt:
                typeof (val as FlashcardProgressRecord).nextReviewAt === 'number'
                  ? (val as FlashcardProgressRecord).nextReviewAt
                  : Date.now(),
              reviews:
                typeof (val as FlashcardProgressRecord).reviews === 'number'
                  ? (val as FlashcardProgressRecord).reviews
                  : 1,
            };
          }
        }
      }

      const safeAnnotations: Record<string, ReadingAnnotation> = {};
      if (payload.readingAnnotations && typeof payload.readingAnnotations === 'object') {
        for (const [k, val] of Object.entries(payload.readingAnnotations as Record<string, unknown>)) {
          if (val && typeof val === 'object' && typeof (val as ReadingAnnotation).text === 'string') {
            safeAnnotations[k] = {
              text: (val as ReadingAnnotation).text,
              updatedAt:
                typeof (val as ReadingAnnotation).updatedAt === 'number'
                  ? (val as ReadingAnnotation).updatedAt
                  : Date.now(),
            };
          }
        }
      }

      const safeCustomReadings: ClassicReading[] = Array.isArray(payload.customReadings)
        ? payload.customReadings.filter(
            (r): r is ClassicReading =>
              Boolean(r) &&
              typeof r === 'object' &&
              typeof (r as ClassicReading).id === 'string' &&
              typeof (r as ClassicReading).title === 'string' &&
              Array.isArray((r as ClassicReading).passages),
          )
        : [];

      const nextState: StudyState = {
        completedPhilosophers: safeStringArr(payload.completedPhilosophers),
        bookmarkedPhilosophers: safeStringArr(payload.bookmarkedPhilosophers),
        bookmarkedTerms: safeStringArr(payload.bookmarkedTerms),
        bookmarkedQuotes: safeQuotes,
        experimentResults: safeExpResults,
        notes: safeNotes,
        solvedQuizzes: safeStringArr(payload.solvedQuizzes),
        flashcardProgress: safeFlash,
        completedReadings: safeStringArr(payload.completedReadings),
        readingAnnotations: safeAnnotations,
        customReadings: safeCustomReadings,
        gameStats:
          payload.gameStats && typeof payload.gameStats === 'object'
            ? {
                chronoBest: typeof (payload.gameStats as GameStats).chronoBest === 'number' ? (payload.gameStats as GameStats).chronoBest : 0,
                detectiveBest: typeof (payload.gameStats as GameStats).detectiveBest === 'number' ? (payload.gameStats as GameStats).detectiveBest : 0,
                deduceWins: typeof (payload.gameStats as GameStats).deduceWins === 'number' ? (payload.gameStats as GameStats).deduceWins : 0,
                archonWins: typeof (payload.gameStats as GameStats).archonWins === 'number' ? (payload.gameStats as GameStats).archonWins : 0,
                archonEndings: safeStringArr((payload.gameStats as GameStats).archonEndings),
                playedGames: safeStringArr((payload.gameStats as GameStats).playedGames),
                badges: safeStringArr((payload.gameStats as GameStats).badges),
              }
            : DEFAULT_GAME_STATS,
        theme: payload.theme === 'dark' ? 'dark' : 'light',
      };

      setState(nextState);
      return {
        ok: true,
        message: `已恢复：${nextState.completedPhilosophers.length} 位已研读、${Object.keys(nextState.notes).length} 篇随笔、${nextState.bookmarkedTerms.length} 条术语、${nextState.bookmarkedQuotes.length} 条金句。`,
      };
    } catch {
      return { ok: false, message: 'JSON 解析失败，请确认选择的是正确的备份文件。' };
    }
  }, []);

  const exportNotesMarkdown = useCallback(() => {
    const lines: string[] = [
      '# 爱智之径 · 西方哲学史学习笔记',
      '',
      `> 导出时间：${new Date().toLocaleString('zh-CN')}`,
      `> 研读进度：${state.completedPhilosophers.length} 位哲学家 ｜ 通关思辨题：${state.solvedQuizzes.length} 道 ｜ 思想实验：${Object.keys(state.experimentResults).length} 场`,
      '',
      '---',
      '',
      '## 一、八大时代进度总览',
      '',
    ];

    ERAS.forEach((era) => {
      const done = era.philosopherIds.filter((id) => state.completedPhilosophers.includes(id)).length;
      lines.push(`- **${era.roman}. ${era.title}**（${era.period}）：${done} / ${era.philosopherIds.length}`);
    });

    const noteEntries = Object.entries(state.notes);
    lines.push('', '## 二、个人思考随笔', '');
    if (noteEntries.length === 0) {
      lines.push('_暂未撰写随笔。可在任意哲学家学习页底部记录想法。_');
    } else {
      noteEntries.forEach(([pid, n]) => {
        const p = PHILOSOPHER_MAP[pid];
        lines.push(`### ${p ? p.name : pid}${p ? `（${p.years}）` : ''}`);
        lines.push('');
        lines.push(n.text.trim());
        lines.push('');
      });
    }

    lines.push('## 三、收藏的原典金句', '');
    if (state.bookmarkedQuotes.length === 0) {
      lines.push('_暂未收藏金句。_');
    } else {
      state.bookmarkedQuotes.forEach((q) => {
        lines.push(`> “${q.chinese}”`);
        lines.push(`> —— ${q.philosopherName}《${q.source}》`);
        lines.push('');
      });
    }

    lines.push('## 四、收藏的多语种术语', '');
    if (state.bookmarkedTerms.length === 0) {
      lines.push('_暂未收藏术语。_');
    } else {
      state.bookmarkedTerms.forEach((tid) => {
        const t = GLOSSARY_MAP[tid];
        if (!t) return;
        lines.push(`- **${t.term}**（\`${t.original}\` · ${t.language}）：${t.definition}`);
      });
    }

    lines.push('', '## 五、思想实验诊断记录', '');
    const expEntries = Object.entries(state.experimentResults);
    if (expEntries.length === 0) {
      lines.push('_暂未完成思想实验。_');
    } else {
      expEntries.forEach(([eid, rec]) => {
        const exp = EXPERIMENT_MAP[eid];
        const profile = exp?.profiles.find((p) => p.id === rec.profileId);
        if (exp) {
          lines.push(`- **${exp.title}**：${profile ? profile.title : rec.profileId}`);
        }
      });
    }

    const annEntries = Object.entries(state.readingAnnotations);
    lines.push('', '## 六、经典原典细读批注', '');
    if (annEntries.length === 0) {
      lines.push('_暂未撰写原典批注。可在经典细读室的任意段落右侧记录感悟。_');
    } else {
      annEntries.forEach(([key, ann]) => {
        const [rid, pid] = key.split('::');
        const custom = state.customReadings.find((r) => r.id === rid);
        const label = custom ? `${custom.workTitle}（${pid}）` : `${rid}（${pid}）`;
        lines.push(`### ${label}`);
        lines.push('');
        lines.push(ann.text.trim());
        lines.push('');
      });
    }

    return lines.join('\n') + '\n';
  }, [state]);

  return (
    <StudyContext.Provider
      value={{
        ...state,
        togglePhilosopherComplete,
        togglePhilosopherBookmark,
        toggleTermBookmark,
        toggleQuoteBookmark,
        recordExperimentResult,
        saveNote,
        markQuizSolved,
        reviewFlashcard,
        toggleReadingComplete,
        saveReadingAnnotation,
        addCustomReading,
        updateCustomReading,
        deleteCustomReading,
        recordGameResult,
        toggleTheme,
        exportStudyData,
        importStudyData,
        exportNotesMarkdown,
        searchOpen,
        setSearchOpen,
        drawerOpen,
        setDrawerOpen,
        syncOpen,
        setSyncOpen,
        syncState: {
          status: syncStatus,
          spaceName: syncProfile?.spaceName ?? '',
          lastSyncedAt: syncProfile?.lastSyncedAt ?? null,
          lastRevision: syncProfile?.lastRevision ?? 0,
          error: syncError,
          includeAiConfig: syncProfile?.includeAiConfig ?? false,
        },
        connectCloudSync,
        syncCloudNow,
        disconnectCloudSync,
        setCloudIncludeAiConfig,
        deleteCloudVault,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
};

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
}
