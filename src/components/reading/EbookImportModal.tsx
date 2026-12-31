import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  BookText,
  CheckSquare,
  FileText,
  Library,
  Loader2,
  Search,
  Settings2,
  Sparkles,
  Square,
  Trash2,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import { EbookConceptXray } from './EbookConceptXray';
import type { ClassicReading, GlossaryTerm } from '../../types/philosophy';
import { GLOSSARY_TERMS } from '../../data/glossary';
import { isAiConfigured, loadAiConfig, type AiConfig } from '../../services/aiClient';
import {
  getAudioSnapshot,
  naturalAudio,
  subscribeAudioState,
} from '../../services/naturalAudio';
import {
  createOfflineCustomReading,
  generateCustomReadingWithAi,
  type ReadableMode,
} from '../../services/readingGenerator';
import {
  detectExcerptStyle,
  sanitizeSourceExcerpt,
} from '../../shared-core/readingTextTools';
import {
  deleteEbook,
  listEbooks,
  parseEbookFile,
  saveEbook,
  type ParsedEbook,
} from '../../services/ebookParser';
import { AiSettingsModal } from '../agora/AiSettingsModal';

const ANCHOR_STORAGE_KEY = 'sophia_ebook_anchors_v1';

interface EbookAnchorStore {
  lastChapterIdx: Record<string, number>;
  anchors: Record<string, { readingId: string; title: string }>;
}

interface SelectedPara {
  chapterIdx: number;
  paraIdx: number;
  chapterTitle: string;
  text: string;
}

function loadAnchorStore(): EbookAnchorStore {
  if (typeof window === 'undefined') return { lastChapterIdx: {}, anchors: {} };
  try {
    const raw = window.localStorage.getItem(ANCHOR_STORAGE_KEY);
    if (!raw) return { lastChapterIdx: {}, anchors: {} };
    const parsed = JSON.parse(raw) as Partial<EbookAnchorStore>;
    return {
      lastChapterIdx: parsed.lastChapterIdx && typeof parsed.lastChapterIdx === 'object' ? parsed.lastChapterIdx : {},
      anchors: parsed.anchors && typeof parsed.anchors === 'object' ? parsed.anchors : {},
    };
  } catch {
    return { lastChapterIdx: {}, anchors: {} };
  }
}

function saveAnchorStore(store: EbookAnchorStore): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ANCHOR_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage errors
  }
}

// Precompute longest-first regex (including split aliases like "理念 / 相" -> "理念", "存在（有）" -> "存在")
const GLOSSARY_BY_TERM = new Map<string, GlossaryTerm>();
GLOSSARY_TERMS.forEach((t) => {
  const candidates = new Set<string>();
  const stripped = t.term.replace(/（[^）]*）|\([^)]*\)/g, '').trim();
  if (t.term.length >= 2) candidates.add(t.term);
  if (stripped.length >= 2) candidates.add(stripped);
  stripped.split(/\s*[\/／、]\s*/).forEach((part) => {
    const clean = part.trim();
    if (clean.length >= 2) candidates.add(clean);
  });
  candidates.forEach((key) => {
    if (!GLOSSARY_BY_TERM.has(key)) GLOSSARY_BY_TERM.set(key, t);
  });
});
const GLOSSARY_TERM_LIST = Array.from(GLOSSARY_BY_TERM.keys()).sort((a, b) => b.length - a.length);
const GLOSSARY_REGEX =
  GLOSSARY_TERM_LIST.length > 0
    ? new RegExp(`(${GLOSSARY_TERM_LIST.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g')
    : null;

interface Props {
  open: boolean;
  onClose: () => void;
  onReadingCreated: (reading: ClassicReading) => void;
  onShelfCountChange?: (count: number) => void;
}

function formatCharCount(count: number): string {
  if (count >= 10000) return `${(count / 10000).toFixed(1)} 万字`;
  return `${count.toLocaleString('zh-CN')} 字`;
}

function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function renderParagraphContent(
  text: string,
  query: string,
  enableGlossary: boolean,
  onPickTerm: (term: GlossaryTerm) => void,
): React.ReactNode {
  const renderWithGlossary = (chunk: string, keyPrefix: string): React.ReactNode => {
    if (!enableGlossary || !GLOSSARY_REGEX) return chunk;
    const pieces = chunk.split(GLOSSARY_REGEX);
    if (pieces.length <= 1) return chunk;
    return pieces.map((piece, idx) => {
      const term = GLOSSARY_BY_TERM.get(piece);
      if (term) {
        return (
          <button
            key={`${keyPrefix}-g-${idx}`}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPickTerm(term);
            }}
            className="mx-0.5 inline cursor-pointer border-b border-dotted border-[var(--accent-gold)] font-medium text-[var(--accent-gold)] transition hover:bg-[color-mix(in_srgb,var(--accent-gold)_12%,transparent)]"
            title={`术语浮窗：${term.term}（${term.original}）`}
          >
            {piece}
          </button>
        );
      }
      return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{piece}</React.Fragment>;
    });
  };

  const trimmed = query.trim();
  if (!trimmed) return renderWithGlossary(text, 'p');
  const re = new RegExp(`(${escapeRegExp(trimmed)})`, 'gi');
  const parts = text.split(re);
  if (parts.length <= 1) return renderWithGlossary(text, 'p');
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark
        key={`m-${idx}`}
        className="rounded px-0.5 font-medium"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--accent-gold) 30%, transparent)',
          color: 'var(--text-primary)',
        }}
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={`r-${idx}`}>{renderWithGlossary(part, `r-${idx}`)}</React.Fragment>
    ),
  );
}

const FORMAT_LABELS: Record<ParsedEbook['format'], string> = {
  epub: 'EPUB',
  txt: 'TXT',
  md: 'MD',
  html: 'HTML',
};

export const EbookImportModal: React.FC<Props> = ({
  open,
  onClose,
  onReadingCreated,
  onShelfCountChange,
}) => {
  const [aiConfig, setAiConfig] = useState<AiConfig>(() => loadAiConfig());
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [books, setBooks] = useState<ParsedEbook[]>([]);
  const [loadingShelf, setLoadingShelf] = useState(false);
  const [parsing, setParsing] = useState(false);
  const [parseStage, setParseStage] = useState('');
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [activeBookId, setActiveBookId] = useState<string | null>(null);
  const [workbenchMode, setWorkbenchMode] = useState<'toc' | 'xray'>('toc');
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [editTitle, setEditTitle] = useState('');
  const [editAuthor, setEditAuthor] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBasket, setSelectedBasket] = useState<SelectedPara[]>([]);
  const [lastSelectedIdx, setLastSelectedIdx] = useState<number | null>(null);
  const [passageCount, setPassageCount] = useState<3 | 4>(3);
  const [cleanMarkers, setCleanMarkers] = useState(true);
  const [readableMode, setReadableMode] = useState<ReadableMode>('auto');
  const [glossaryHighlight, setGlossaryHighlight] = useState(true);
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState<GlossaryTerm | null>(null);
  const [anchorStore, setAnchorStore] = useState<EbookAnchorStore>(() => loadAnchorStore());
  const [narratingId, setNarratingId] = useState<string | null>(() => getAudioSnapshot().narratingId);

  const [generatingAi, setGeneratingAi] = useState(false);
  const [aiProgress, setAiProgress] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return subscribeAudioState(() => setNarratingId(getAudioSnapshot().narratingId));
  }, []);

  useEffect(() => {
    if (!open) {
      setActiveGlossaryTerm(null);
      if (getAudioSnapshot().narratingId === '__ebook_sel__') {
        naturalAudio.stopNarration();
      }
    }
  }, [open]);

  const loadShelf = useCallback(async () => {
    setLoadingShelf(true);
    try {
      const items = await listEbooks();
      setBooks(items);
      onShelfCountChange?.(items.length);
    } catch (err) {
      setError(err instanceof Error ? err.message : '读取本地电子书架失败。');
    } finally {
      setLoadingShelf(false);
    }
  }, [onShelfCountChange]);

  useEffect(() => {
    if (!open) return;
    setError(null);
    void loadShelf();
  }, [open, loadShelf]);

  const activeBook = useMemo(
    () => books.find((b) => b.id === activeBookId) ?? null,
    [books, activeBookId],
  );

  const activeChapter = useMemo(() => {
    if (!activeBook) return null;
    return activeBook.chapters[activeChapterIdx] ?? activeBook.chapters[0] ?? null;
  }, [activeBook, activeChapterIdx]);

  const openBook = useCallback(
    (book: ParsedEbook) => {
      const remembered = anchorStore.lastChapterIdx[book.id] ?? 0;
      const safeChapterIdx =
        remembered >= 0 && remembered < book.chapters.length ? remembered : 0;
      setActiveBookId(book.id);
      setWorkbenchMode('toc');
      setActiveChapterIdx(safeChapterIdx);
      setEditTitle(book.title);
      setEditAuthor(book.author);
      setSearchQuery('');
      setSelectedBasket([]);
      setLastSelectedIdx(null);
      setActiveGlossaryTerm(null);
      setError(null);
    },
    [anchorStore.lastChapterIdx],
  );

  const persistBookMeta = useCallback(
    async (nextTitle: string, nextAuthor: string) => {
      if (!activeBook) return;
      const trimmedTitle = nextTitle.trim() || activeBook.title;
      const trimmedAuthor = nextAuthor.trim() || '未知作者';
      if (trimmedTitle === activeBook.title && trimmedAuthor === activeBook.author) return;
      const updated: ParsedEbook = {
        ...activeBook,
        title: trimmedTitle,
        author: trimmedAuthor,
      };
      setBooks((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
      try {
        await saveEbook(updated);
      } catch {
        // non-blocking metadata persistence
      }
    },
    [activeBook],
  );

  const handleFileImport = useCallback(
    async (file: File) => {
      setError(null);
      setParsing(true);
      setParseStage(`正在解析「${file.name}」…`);
      try {
        const parsed = await parseEbookFile(file);
        setParseStage(
          `解析完成（${parsed.chapters.length} 章 · ${formatCharCount(parsed.totalChars)}），正在存入本地书架…`,
        );
        await saveEbook(parsed);
        const updatedList = [parsed, ...books.filter((b) => b.id !== parsed.id)];
        setBooks(updatedList);
        onShelfCountChange?.(updatedList.length);
        openBook(parsed);
      } catch (err) {
        setError(err instanceof Error ? err.message : '电子书解析失败，请检查文件格式。');
      } finally {
        setParsing(false);
        setParseStage('');
      }
    },
    [books, onShelfCountChange, openBook],
  );

  const handleDeleteBook = useCallback(
    async (e: React.MouseEvent, id: string) => {
      e.stopPropagation();
      setError(null);
      try {
        await deleteEbook(id);
        const next = books.filter((b) => b.id !== id);
        setBooks(next);
        onShelfCountChange?.(next.length);
        if (activeBookId === id) {
          setActiveBookId(null);
          setSelectedBasket([]);
          setLastSelectedIdx(null);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : '删除本地电子书失败。');
      }
    },
    [activeBookId, books, onShelfCountChange],
  );

  // Full-book search hit counts per chapter index
  const searchStats = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!activeBook || !q) {
      return { byChapter: new Map<number, number>(), matchedChapters: 0, matchedParagraphs: 0 };
    }
    const byChapter = new Map<number, number>();
    let matchedParagraphs = 0;
    activeBook.chapters.forEach((ch, idx) => {
      let hits = 0;
      for (const p of ch.paragraphs) {
        if (p.toLowerCase().includes(q)) hits += 1;
      }
      if (hits > 0) {
        byChapter.set(idx, hits);
        matchedParagraphs += hits;
      }
    });
    return { byChapter, matchedChapters: byChapter.size, matchedParagraphs };
  }, [activeBook, searchQuery]);

  const sortedBasket = useMemo(
    () =>
      [...selectedBasket].sort((a, b) =>
        a.chapterIdx !== b.chapterIdx ? a.chapterIdx - b.chapterIdx : a.paraIdx - b.paraIdx,
      ),
    [selectedBasket],
  );

  const selectedChapterCount = useMemo(
    () => new Set(sortedBasket.map((s) => s.chapterIdx)).size,
    [sortedBasket],
  );

  const selectedText = useMemo(() => {
    if (sortedBasket.length === 0) return '';
    return sortedBasket
      .map((s) => (cleanMarkers ? sanitizeSourceExcerpt(s.text) : s.text))
      .filter(Boolean)
      .join('\n\n');
  }, [cleanMarkers, sortedBasket]);

  const excerptStyle = useMemo(
    () => detectExcerptStyle(selectedText),
    [selectedText],
  );

  const selectedChars = selectedText.replace(/\s+/g, '').length;

  const isParaSelected = (chapterIdx: number, paraIdx: number) =>
    selectedBasket.some((s) => s.chapterIdx === chapterIdx && s.paraIdx === paraIdx);

  const toggleParagraph = (idx: number, shiftRange = false) => {
    if (!activeChapter) return;
    if (shiftRange && lastSelectedIdx !== null) {
      const start = Math.min(lastSelectedIdx, idx);
      const end = Math.max(lastSelectedIdx, idx);
      setSelectedBasket((prev) => {
        const next = [...prev];
        for (let i = start; i <= end; i += 1) {
          if (!next.some((s) => s.chapterIdx === activeChapterIdx && s.paraIdx === i)) {
            const text = activeChapter.paragraphs[i];
            if (text) {
              next.push({
                chapterIdx: activeChapterIdx,
                paraIdx: i,
                chapterTitle: activeChapter.title,
                text,
              });
            }
          }
        }
        return next;
      });
      setLastSelectedIdx(idx);
      return;
    }

    setSelectedBasket((prev) => {
      if (prev.some((s) => s.chapterIdx === activeChapterIdx && s.paraIdx === idx)) {
        return prev.filter((s) => !(s.chapterIdx === activeChapterIdx && s.paraIdx === idx));
      }
      const text = activeChapter.paragraphs[idx];
      if (!text) return prev;
      return [
        ...prev,
        {
          chapterIdx: activeChapterIdx,
          paraIdx: idx,
          chapterTitle: activeChapter.title,
          text,
        },
      ];
    });
    setLastSelectedIdx(idx);
  };

  const selectRangeFromLast = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    toggleParagraph(idx, true);
  };

  const selectFirstThree = () => {
    if (!activeChapter) return;
    const count = Math.min(3, activeChapter.paragraphs.length);
    setSelectedBasket((prev) => {
      const kept = prev.filter((s) => s.chapterIdx !== activeChapterIdx);
      for (let i = 0; i < count; i += 1) {
        kept.push({
          chapterIdx: activeChapterIdx,
          paraIdx: i,
          chapterTitle: activeChapter.title,
          text: activeChapter.paragraphs[i],
        });
      }
      return kept;
    });
    setLastSelectedIdx(count > 0 ? count - 1 : null);
  };

  const clearSelection = () => {
    setSelectedBasket([]);
    setLastSelectedIdx(null);
  };

  const switchChapter = (idx: number) => {
    setActiveChapterIdx(idx);
    // Keep cross-chapter basket intact; only reset shift-range pointer
    setLastSelectedIdx(null);
    if (activeBook) {
      setAnchorStore((prev) => {
        const next: EbookAnchorStore = {
          ...prev,
          lastChapterIdx: { ...prev.lastChapterIdx, [activeBook.id]: idx },
        };
        saveAnchorStore(next);
        return next;
      });
    }
  };

  const recordReadingAnchors = (reading: ClassicReading) => {
    if (!activeBook || sortedBasket.length === 0) return;
    setAnchorStore((prev) => {
      const nextAnchors = { ...prev.anchors };
      sortedBasket.forEach((item) => {
        nextAnchors[`${activeBook.id}::${item.chapterIdx}::${item.paraIdx}`] = {
          readingId: reading.id,
          title: reading.title,
        };
      });
      const next: EbookAnchorStore = {
        lastChapterIdx: { ...prev.lastChapterIdx, [activeBook.id]: activeChapterIdx },
        anchors: nextAnchors,
      };
      saveAnchorStore(next);
      return next;
    });
  };

  const buildTopicLabel = (chapterFallback: string) => {
    if (selectedChapterCount > 1) {
      const uniqueTitles = Array.from(new Set(sortedBasket.map((s) => s.chapterTitle)));
      return `跨章对读（${uniqueTitles.slice(0, 2).join(' × ')}${uniqueTitles.length > 2 ? '…' : ''}）`;
    }
    return sortedBasket[0]?.chapterTitle || chapterFallback;
  };

  const handleGenerateAi = async () => {
    if (!activeBook || !activeChapter) return;
    if (!selectedText.trim()) {
      setError('请先勾选至少 1 段正文再生成细读。');
      return;
    }
    const live = isAiConfigured(aiConfig);
    if (!live) {
      setSettingsOpen(true);
      return;
    }
    setGeneratingAi(true);
    setAiProgress(null);
    setError(null);
    const title = editTitle.trim() || activeBook.title;
    const author = editAuthor.trim() || activeBook.author;
    const topicLabel = buildTopicLabel(activeChapter.title);
    try {
      await persistBookMeta(title, author);
      const reading = await generateCustomReadingWithAi(
        aiConfig,
        {
          query: `${title} · ${topicLabel}`,
          authorHint: author,
          pastedText: selectedText,
          passageCount,
          cleanMarkers,
          readableMode,
          mergeToTargetCount: true,
        },
        ({ batchStart, batchEnd, total }) => {
          setAiProgress(
            batchStart === batchEnd
              ? `正在生成第 ${batchStart} / ${total} 段…`
              : `正在生成第 ${batchStart}–${batchEnd} / ${total} 段…`,
          );
        },
      );
      recordReadingAnchors(reading);
      onReadingCreated(reading);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'AI 生成四维精读失败，请重试或改用离线生成。');
    } finally {
      setGeneratingAi(false);
      setAiProgress(null);
    }
  };

  const handleGenerateOffline = async () => {
    if (!activeBook || !activeChapter) return;
    if (!selectedText.trim()) {
      setError('请先勾选至少 1 段正文再生成细读。');
      return;
    }
    setError(null);
    const title = editTitle.trim() || activeBook.title;
    const author = editAuthor.trim() || activeBook.author;
    const topicLabel = buildTopicLabel(activeChapter.title);
    try {
      await persistBookMeta(title, author);
      const reading = createOfflineCustomReading({
        workTitle: title,
        title: topicLabel,
        authorName: author,
        rawText: selectedText,
        cleanMarkers,
      });
      recordReadingAnchors(reading);
      onReadingCreated(reading);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : '离线创建细读失败。');
    }
  };

  if (!open) return null;

  const live = isAiConfigured(aiConfig);
  const lengthStatus =
    selectedChars === 0
      ? 'idle'
      : selectedChars >= 300 && selectedChars <= 2500
        ? 'good'
        : selectedChars > 2500
          ? 'long'
          : 'short';

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-5 backdrop-blur-[2px]"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label="整本电子书解析与选段细读"
      >
        <div
          className="card-editorial animate-fade-up flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl"
          style={{ boxShadow: 'var(--shadow-popover)' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] px-5 py-3.5 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              {activeBook ? (
                <button
                  type="button"
                  onClick={() => {
                    void persistBookMeta(editTitle, editAuthor);
                    setActiveBookId(null);
                    setSelectedBasket([]);
                    setLastSelectedIdx(null);
                    setError(null);
                  }}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> 书架
                </button>
              ) : (
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--accent-gold)_16%,transparent)] text-[var(--accent-gold)]">
                  <Library className="h-4.5 w-4.5" />
                </span>
              )}

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="font-serif-editorial truncate text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                    {activeBook ? editTitle || activeBook.title : '整本电子书书架 · 选段细读'}
                  </h2>
                  {activeBook && (
                    <span className="shrink-0 rounded-full bg-[color-mix(in_srgb,var(--accent-ultramarine)_14%,transparent)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-ultramarine)]">
                      {FORMAT_LABELS[activeBook.format]}
                    </span>
                  )}
                </div>
                <p className="truncate text-[11px] text-[var(--text-muted)]">
                  {activeBook
                    ? `${activeBook.chapters.length} 章 · ${formatCharCount(activeBook.totalChars)} · 仅存于本机 IndexedDB`
                    : '纯前端零依赖解析 EPUB / TXT / MD / HTML（兼容中文 GBK 古籍编码）'}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {activeBook && (
                <div className="inline-flex rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setWorkbenchMode('toc')}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold transition ${
                      workbenchMode === 'toc'
                        ? 'bg-[var(--text-primary)] text-[var(--bg-page)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <BookOpen className="h-3 w-3" /> 目录选段
                  </button>
                  <button
                    type="button"
                    onClick={() => setWorkbenchMode('xray')}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold transition ${
                      workbenchMode === 'xray'
                        ? 'bg-[var(--accent-gold)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Activity className="h-3 w-3" /> 概念 X 光机
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              >
                <Settings2 className="h-3 w-3" />
                <span className="hidden sm:inline">{live ? `已连 ${aiConfig.model}` : '配置 AI 密钥'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                aria-label="关闭弹窗"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mx-5 mt-3 flex items-start justify-between gap-2 rounded-xl border border-[var(--accent-terracotta)]/40 bg-[color-mix(in_srgb,var(--accent-terracotta)_10%,var(--bg-surface))] px-3.5 py-2.5 text-xs text-[var(--accent-terracotta)] sm:mx-6">
              <span>{error}</span>
              <button
                type="button"
                onClick={() => setError(null)}
                className="shrink-0 opacity-80 hover:opacity-100"
                aria-label="关闭提示"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Body: Shelf View vs Workbench View */}
          {!activeBook ? (
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Drop Zone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) void handleFileImport(file);
                }}
                onClick={() => {
                  if (!parsing) fileInputRef.current?.click();
                }}
                className={`group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-9 text-center transition ${
                  dragging
                    ? 'border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_10%,var(--bg-surface))]'
                    : 'border-[var(--border-strong)] bg-[var(--bg-page)]/70 hover:border-[var(--accent-gold)] hover:bg-[color-mix(in_srgb,var(--accent-gold)_6%,var(--bg-surface))]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".epub,.txt,.md,.markdown,.html,.htm"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void handleFileImport(file);
                    e.target.value = '';
                  }}
                />

                {parsing ? (
                  <>
                    <Loader2 className="h-9 w-9 animate-spin text-[var(--accent-gold)]" />
                    <div className="mt-3 text-sm font-semibold text-[var(--text-primary)]">{parseStage}</div>
                    <div className="mt-1 text-xs text-[var(--text-muted)]">全部解析均在本地浏览器完成，原文不上传服务器</div>
                  </>
                ) : (
                  <>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--accent-gold)_14%,transparent)] text-[var(--accent-gold)] transition group-hover:scale-105">
                      <Upload className="h-5.5 w-5.5" />
                    </span>
                    <div className="font-serif-editorial mt-3 text-base font-bold text-[var(--text-primary)]">
                      拖拽或点击上传整本电子书
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center justify-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                      {['.epub', '.txt', '.md', '.html'].map((ext) => (
                        <span
                          key={ext}
                          className="rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-2 py-0.5 font-medium text-[var(--text-secondary)]"
                        >
                          {ext}
                        </span>
                      ))}
                      <span>· 自动识别 UTF-8 / GB18030 中文古籍与章节目录</span>
                    </div>
                  </>
                )}
              </div>

              {/* Local Bookshelf */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    <BookOpen className="h-4 w-4 text-[var(--accent-gold)]" />
                    本地电子书架（{books.length} 本）
                  </h3>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    存储于 IndexedDB，不占用云同步空间
                  </span>
                </div>

                {loadingShelf ? (
                  <div className="flex items-center justify-center py-10 text-xs text-[var(--text-muted)]">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 正在读取本地书架…
                  </div>
                ) : books.length === 0 ? (
                  <div className="subtle-surface rounded-2xl p-8 text-center text-xs text-[var(--text-secondary)]">
                    书架暂空。上传一本哲学经典（EPUB / TXT / MD / HTML）后，即可在此检索全书并随时挑选任意段落生成细读卡片。
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {books.map((book) => (
                      <div
                        key={book.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => openBook(book)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            openBook(book);
                          }
                        }}
                        className="group flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)]/80 p-4 text-left transition hover:-translate-y-0.5 hover:border-[var(--accent-gold)] hover:bg-[var(--bg-surface)]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-[color-mix(in_srgb,var(--accent-ultramarine)_14%,transparent)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-ultramarine)]">
                              {FORMAT_LABELS[book.format]}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => void handleDeleteBook(e, book.id)}
                              className="rounded p-1 text-[var(--text-muted)] opacity-70 transition hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-terracotta)] hover:opacity-100"
                              title="从本地书架删除"
                              aria-label={`删除《${book.title}》`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <h4 className="font-serif-editorial mt-2.5 line-clamp-2 text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                            {book.title}
                          </h4>
                          <div className="mt-1 truncate text-xs text-[var(--text-secondary)]">
                            {book.author}
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[var(--border-color)] pt-2.5 text-[11px] text-[var(--text-muted)]">
                          <span>
                            {book.chapters.length} 章 · {formatCharCount(book.totalChars)}
                          </span>
                          <span>{formatFileSize(book.fileSize)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Workbench View: TOC/Search OR Concept X-Ray */
            <>
              {workbenchMode === 'xray' ? (
                <EbookConceptXray
                  book={activeBook}
                  onAddParagraphs={(items) => {
                    setSelectedBasket((prev) => {
                      const next = [...prev];
                      for (const item of items) {
                        if (
                          !next.some(
                            (s) =>
                              s.chapterIdx === item.chapterIdx && s.paraIdx === item.paraIdx,
                          )
                        ) {
                          next.push(item);
                        }
                      }
                      return next;
                    });
                    if (items.length === 1) {
                      switchChapter(items[0].chapterIdx);
                    }
                  }}
                />
              ) : (
              <div className="flex min-h-0 flex-1 flex-col overflow-hidden md:flex-row">
                {/* Left Sidebar: Metadata + Full-book Search + Chapter TOC */}
                <aside className="flex max-h-56 shrink-0 flex-col border-b border-[var(--border-color)] bg-[var(--bg-subtle)]/35 md:max-h-none md:w-72 md:border-r md:border-b-0 lg:w-80">
                  <div className="space-y-2.5 border-b border-[var(--border-color)] p-3.5">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[10px] font-semibold text-[var(--text-muted)]">书名（可微调）</label>
                        <input
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          onBlur={() => void persistBookMeta(editTitle, editAuthor)}
                          className="mt-1 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-semibold text-[var(--text-muted)]">作者（可微调）</label>
                        <input
                          value={editAuthor}
                          onChange={(e) => setEditAuthor(e.target.value)}
                          onBlur={() => void persistBookMeta(editTitle, editAuthor)}
                          className="mt-1 w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
                      <input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="全书关键词实时检索…"
                        className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] py-1.5 pr-7 pl-8 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          className="absolute top-1/2 right-2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          aria-label="清空检索"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                    {searchQuery.trim() && (
                      <div className="text-[10px] text-[var(--text-secondary)]">
                        {searchStats.matchedParagraphs > 0
                          ? `命中 ${searchStats.matchedChapters} 章 · ${searchStats.matchedParagraphs} 段`
                          : '全书未找到匹配段落'}
                      </div>
                    )}
                  </div>

                  {/* Chapter List */}
                  <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {activeBook.chapters.map((ch, idx) => {
                      const isActive = idx === activeChapterIdx;
                      const hitCount = searchStats.byChapter.get(idx) ?? 0;
                      const chapterAnchoredCount = ch.paragraphs.reduce(
                        (sum, _, pIdx) =>
                          sum + (anchorStore.anchors[`${activeBook.id}::${idx}::${pIdx}`] ? 1 : 0),
                        0,
                      );
                      const chapterBasketCount = selectedBasket.filter(
                        (s) => s.chapterIdx === idx,
                      ).length;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => switchChapter(idx)}
                          className={`flex w-full items-start justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition ${
                            isActive
                              ? 'border border-[var(--accent-gold)]/60 bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] font-semibold text-[var(--text-primary)]'
                              : hitCount > 0
                                ? 'border border-[var(--accent-gold)]/35 bg-[color-mix(in_srgb,var(--accent-gold)_6%,var(--bg-surface))] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                                : 'border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <div className="truncate">{ch.title}</div>
                            <div className="mt-0.5 flex items-center gap-1.5 text-[10px] font-normal text-[var(--text-muted)]">
                              <span>
                                {ch.paragraphs.length} 段 · {formatCharCount(ch.charCount)}
                              </span>
                              {chapterAnchoredCount > 0 && (
                                <span className="text-[var(--accent-sage)]">
                                  · 已读 {chapterAnchoredCount}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-1">
                            {chapterBasketCount > 0 && (
                              <span className="rounded-full bg-[var(--accent-ultramarine)] px-1.5 py-0.5 text-[9px] font-semibold text-white">
                                选{chapterBasketCount}
                              </span>
                            )}
                            {hitCount > 0 && (
                              <span className="rounded-full bg-[var(--accent-gold)] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                                {hitCount}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </aside>

                {/* Right Pane: Numbered Paragraphs */}
                <main className="flex min-w-0 flex-1 flex-col overflow-hidden bg-[var(--bg-page)]/55">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-color)] bg-[var(--bg-surface)]/80 px-4 py-2.5 sm:px-5">
                    <div className="min-w-0">
                      <h3 className="font-serif-editorial truncate text-sm font-bold text-[var(--text-primary)] sm:text-base">
                        {activeChapter?.title}
                      </h3>
                      <p className="text-[10px] text-[var(--text-muted)]">
                        点击单段勾选 · 按住 Shift 或点击「连选至此」快速选中连续段落
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-1.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => {
                          setGlossaryHighlight((v) => !v);
                          setActiveGlossaryTerm(null);
                        }}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-medium transition ${
                          glossaryHighlight
                            ? 'border-[var(--accent-gold)]/55 bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] text-[var(--accent-gold)]'
                            : 'border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-secondary)]'
                        }`}
                        title="在电子书正文中自动匹配高亮哲学术语并支持点击浮窗查看"
                      >
                        <BookText className="h-3 w-3" /> 术语浮窗
                      </button>
                      <button
                        type="button"
                        onClick={selectFirstThree}
                        className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1 font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                      >
                        选前 3 段
                      </button>
                      <button
                        type="button"
                        onClick={clearSelection}
                        disabled={selectedBasket.length === 0}
                        className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1 font-medium text-[var(--text-secondary)] hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta)] disabled:opacity-40"
                      >
                        清空选段
                      </button>
                    </div>
                  </div>

                  {activeGlossaryTerm && (
                    <div className="mx-4 mt-3 rounded-2xl border border-[var(--accent-gold)]/45 bg-[var(--bg-surface)] p-3.5 text-xs shadow-sm sm:mx-5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">
                            {activeGlossaryTerm.term}
                          </span>
                          <span className="ml-2 italic text-[var(--accent-gold)]">
                            {activeGlossaryTerm.original}
                          </span>
                          <span className="ml-2 rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]">
                            {activeGlossaryTerm.language}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveGlossaryTerm(null)}
                          className="rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                          aria-label="关闭术语释义"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-1.5 leading-relaxed text-[var(--text-secondary)]">
                        {activeGlossaryTerm.definition}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--text-muted)]">
                        <span>词源：{activeGlossaryTerm.etymology}</span>
                        <Link
                          to={`/glossary?q=${encodeURIComponent(activeGlossaryTerm.term)}`}
                          onClick={onClose}
                          className="inline-flex items-center gap-0.5 font-semibold text-[var(--accent-gold)] hover:underline"
                        >
                          在词典查看 <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  )}

                  <div className="flex-1 space-y-2.5 overflow-y-auto px-4 py-4 sm:px-5">
                    {activeChapter?.paragraphs.map((para, idx) => {
                      const isSelected = isParaSelected(activeChapterIdx, idx);
                      const anchor = anchorStore.anchors[`${activeBook.id}::${activeChapterIdx}::${idx}`];
                      const hasSearchHit =
                        searchQuery.trim().length > 0 &&
                        para.toLowerCase().includes(searchQuery.trim().toLowerCase());
                      const canRangeSelect = lastSelectedIdx !== null && lastSelectedIdx !== idx;

                      return (
                        <div
                          key={idx}
                          role="checkbox"
                          aria-checked={isSelected}
                          tabIndex={0}
                          onClick={(e) => toggleParagraph(idx, e.shiftKey)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              toggleParagraph(idx, e.shiftKey);
                            }
                          }}
                          className={`group cursor-pointer rounded-2xl border p-3.5 transition sm:p-4 ${
                            isSelected
                              ? 'border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_11%,var(--bg-surface))] shadow-xs'
                              : hasSearchHit
                                ? 'border-[var(--accent-gold)]/45 bg-[color-mix(in_srgb,var(--accent-gold)_5%,var(--bg-surface))] hover:border-[var(--accent-gold)]'
                                : 'border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                          }`}
                        >
                          <div className="mb-1.5 flex items-center justify-between gap-2 text-[10px]">
                            <div className="flex items-center gap-1.5 font-medium text-[var(--text-muted)]">
                              {isSelected ? (
                                <CheckSquare className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                              ) : (
                                <Square className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent-gold)]" />
                              )}
                              <span className={isSelected ? 'text-[var(--accent-gold)] font-semibold' : ''}>
                                第 {idx + 1} 段
                              </span>
                              <span>· {para.length} 字</span>
                              {anchor && (
                                <Link
                                  to={`/reader/${anchor.readingId}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onClose();
                                  }}
                                  className="inline-flex items-center gap-0.5 rounded-full bg-[color-mix(in_srgb,var(--accent-sage)_16%,transparent)] px-2 py-0.5 font-semibold text-[var(--accent-sage)] hover:underline"
                                  title={`跳转到细读：${anchor.title}`}
                                >
                                  已细读 <ArrowUpRight className="h-2.5 w-2.5" />
                                </Link>
                              )}
                            </div>

                            {canRangeSelect && (
                              <button
                                type="button"
                                onClick={(e) => selectRangeFromLast(e, idx)}
                                className="rounded-full border border-[var(--accent-gold)]/40 bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-gold)] opacity-85 transition hover:bg-[var(--accent-gold)] hover:text-white group-hover:opacity-100"
                              >
                                连选至此（自第 {lastSelectedIdx + 1} 段）
                              </button>
                            )}
                          </div>
                          <p className="prose-philosophy text-[13.5px] leading-relaxed text-[var(--text-primary)] sm:text-[14px]">
                            {renderParagraphContent(para, searchQuery, glossaryHighlight, setActiveGlossaryTerm)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </main>
              </div>
              )}

              {/* Bottom Action Bar */}
              <div className="space-y-2.5 border-t border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3 sm:px-6">
                {/* 净洗与易读精译模式控制行 */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCleanMarkers((v) => !v)}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-medium transition ${
                        cleanMarkers
                          ? 'border-[var(--accent-sage)]/50 bg-[color-mix(in_srgb,var(--accent-sage)_12%,transparent)] text-[var(--accent-sage)]'
                          : 'border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-muted)]'
                      }`}
                      title="自动去除脚注角标 [1]/①/[^1]、页码夹注、注音与 Markdown 残留符号（对已上传旧书实时生效）"
                    >
                      {cleanMarkers ? '✓ 净洗标记' : '保留原标记'}
                    </button>

                    <div className="inline-flex items-center rounded-full border border-[var(--border-color)] bg-[var(--bg-page)] p-0.5">
                      {[
                        { id: 'auto' as const, label: '智能精译' },
                        { id: 'translate' as const, label: '易读精译' },
                        { id: 'preserve' as const, label: '原字直读' },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setReadableMode(m.id)}
                          className={`rounded-full px-2.5 py-0.5 font-medium transition ${
                            readableMode === m.id
                              ? 'bg-[var(--accent-gold)] text-white'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {sortedBasket.length > 0 && (
                    <span
                      className="rounded-full px-2.5 py-0.5 font-medium"
                      style={{
                        backgroundColor: excerptStyle.needsReadableTranslation
                          ? 'color-mix(in srgb, var(--accent-ultramarine) 12%, transparent)'
                          : 'color-mix(in srgb, var(--accent-sage) 12%, transparent)',
                        color: excerptStyle.needsReadableTranslation
                          ? 'var(--accent-ultramarine)'
                          : 'var(--accent-sage)',
                      }}
                    >
                      {readableMode === 'translate' && !excerptStyle.needsReadableTranslation
                        ? '已选易读精译 · AI 转流畅中文 + 保留净洗原文'
                        : readableMode === 'preserve'
                          ? '原字直读 · 主读区保留净洗选段原文'
                          : excerptStyle.badgeLabel}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[var(--text-primary)]">
                      已选 {sortedBasket.length} 段
                      {selectedChapterCount > 1 ? `（跨 ${selectedChapterCount} 章）` : ''}
                      {' '}· 共 {selectedChars} 字
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-medium"
                      style={{
                        backgroundColor:
                          lengthStatus === 'good'
                            ? 'color-mix(in srgb, var(--accent-sage) 15%, transparent)'
                            : lengthStatus === 'long'
                              ? 'color-mix(in srgb, var(--accent-terracotta) 14%, transparent)'
                              : 'var(--bg-subtle)',
                        color:
                          lengthStatus === 'good'
                            ? 'var(--accent-sage)'
                            : lengthStatus === 'long'
                              ? 'var(--accent-terracotta)'
                              : 'var(--text-muted)',
                      }}
                    >
                      {lengthStatus === 'good'
                        ? `将无损归并为 ≤${passageCount} 个精读段并补全四维精解`
                        : lengthStatus === 'long'
                          ? `无损归并为 ${passageCount} 段，AI 分批（每批 2 段）深解`
                          : '建议 300–2500 字效果最佳'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={sortedBasket.length === 0}
                      onClick={() =>
                        void naturalAudio.speakText(
                          '__ebook_sel__',
                          selectedText.slice(0, 1200),
                          'zh-CN',
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-xl border border-[var(--accent-sage)]/45 bg-[color-mix(in_srgb,var(--accent-sage)_10%,var(--bg-surface))] px-3 py-2 text-xs font-medium text-[var(--accent-sage)] transition hover:border-[var(--accent-sage)] disabled:opacity-45"
                      title="使用右上角自然人声试听所选段落"
                    >
                      {narratingId === '__ebook_sel__' ? (
                        <>
                          <Square className="h-3 w-3" /> 停止朗读
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5" /> 自然朗读所选
                        </>
                      )}
                    </button>

                    {/* Passage count picker */}
                    <div
                      className="inline-flex items-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-0.5 text-[11px]"
                      title="超过目标段数时按顺序无损归并，一字不丢"
                    >
                      {([3, 4] as const).map((cnt) => (
                        <button
                          key={cnt}
                          type="button"
                          onClick={() => setPassageCount(cnt)}
                          className={`rounded-lg px-2.5 py-1 font-medium transition ${
                            passageCount === cnt
                              ? 'bg-[var(--text-primary)] text-[var(--bg-page)]'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {cnt} 段
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      disabled={sortedBasket.length === 0 || generatingAi}
                      onClick={() => void handleGenerateOffline()}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-ultramarine)]/50 bg-[color-mix(in_srgb,var(--accent-ultramarine)_10%,var(--bg-surface))] px-3.5 py-2 text-xs font-semibold text-[var(--accent-ultramarine)] transition hover:bg-[var(--accent-ultramarine)] hover:text-white disabled:opacity-45"
                    >
                      <FileText className="h-3.5 w-3.5" /> 离线即时生成细读
                    </button>

                    <button
                      type="button"
                      disabled={sortedBasket.length === 0 || generatingAi}
                      onClick={() => void handleGenerateAi()}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-92 disabled:opacity-45"
                    >
                      {generatingAi ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                      {generatingAi
                        ? (aiProgress ?? '正在生成四维精读…')
                        : live
                          ? 'AI 生成四维精读（BYOK）'
                          : '配置 Key 并 AI 精读'}
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <AiSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onConfigChange={(cfg) => setAiConfig(cfg)}
      />
    </>
  );
};
