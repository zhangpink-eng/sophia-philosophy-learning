import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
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
  X,
} from 'lucide-react';
import type { ClassicReading } from '../../types/philosophy';
import { isAiConfigured, loadAiConfig, type AiConfig } from '../../services/aiClient';
import {
  createOfflineCustomReading,
  generateCustomReadingWithAi,
} from '../../services/readingGenerator';
import {
  deleteEbook,
  listEbooks,
  parseEbookFile,
  saveEbook,
  type ParsedEbook,
} from '../../services/ebookParser';
import { AiSettingsModal } from '../agora/AiSettingsModal';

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

function renderHighlightedText(text: string, query: string): React.ReactNode {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const re = new RegExp(`(${escapeRegExp(trimmed)})`, 'gi');
  const parts = text.split(re);
  if (parts.length <= 1) return text;
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark
        key={idx}
        className="rounded px-0.5 font-medium"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--accent-gold) 30%, transparent)',
          color: 'var(--text-primary)',
        }}
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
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
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [editTitle, setEditTitle] = useState('');
  const [editAuthor, setEditAuthor] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [lastSelectedIdx, setLastSelectedIdx] = useState<number | null>(null);
  const [passageCount, setPassageCount] = useState<3 | 4>(3);

  const [generatingAi, setGeneratingAi] = useState(false);
  const [aiProgress, setAiProgress] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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

  const openBook = useCallback((book: ParsedEbook) => {
    setActiveBookId(book.id);
    setActiveChapterIdx(0);
    setEditTitle(book.title);
    setEditAuthor(book.author);
    setSearchQuery('');
    setSelectedIndices([]);
    setLastSelectedIdx(null);
    setError(null);
  }, []);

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
          setSelectedIndices([]);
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

  const sortedSelectedIndices = useMemo(
    () => [...selectedIndices].sort((a, b) => a - b),
    [selectedIndices],
  );

  const selectedText = useMemo(() => {
    if (!activeChapter || sortedSelectedIndices.length === 0) return '';
    return sortedSelectedIndices
      .map((i) => activeChapter.paragraphs[i])
      .filter(Boolean)
      .join('\n\n');
  }, [activeChapter, sortedSelectedIndices]);

  const selectedChars = selectedText.replace(/\s+/g, '').length;

  const toggleParagraph = (idx: number, shiftRange = false) => {
    if (shiftRange && lastSelectedIdx !== null) {
      const start = Math.min(lastSelectedIdx, idx);
      const end = Math.max(lastSelectedIdx, idx);
      setSelectedIndices((prev) => {
        const next = new Set(prev);
        for (let i = start; i <= end; i += 1) next.add(i);
        return Array.from(next);
      });
      setLastSelectedIdx(idx);
      return;
    }

    setSelectedIndices((prev) => {
      if (prev.includes(idx)) {
        return prev.filter((i) => i !== idx);
      }
      return [...prev, idx];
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
    const arr = Array.from({ length: count }, (_, i) => i);
    setSelectedIndices(arr);
    setLastSelectedIdx(count > 0 ? count - 1 : null);
  };

  const clearSelection = () => {
    setSelectedIndices([]);
    setLastSelectedIdx(null);
  };

  const switchChapter = (idx: number) => {
    setActiveChapterIdx(idx);
    setSelectedIndices([]);
    setLastSelectedIdx(null);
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
    try {
      await persistBookMeta(title, author);
      const reading = await generateCustomReadingWithAi(
        aiConfig,
        {
          query: `${title} · ${activeChapter.title}`,
          authorHint: author,
          pastedText: selectedText,
          passageCount,
        },
        ({ batchStart, batchEnd, total }) => {
          setAiProgress(
            batchStart === batchEnd
              ? `正在生成第 ${batchStart} / ${total} 段…`
              : `正在生成第 ${batchStart}–${batchEnd} / ${total} 段…`,
          );
        },
      );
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
    try {
      await persistBookMeta(title, author);
      const reading = createOfflineCustomReading({
        workTitle: title,
        title: activeChapter.title,
        authorName: author,
        rawText: selectedText,
      });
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
                    setSelectedIndices([]);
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
            /* Workbench View: Left TOC/Search + Right Paragraph Selection */
            <>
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
                            <div className="mt-0.5 text-[10px] font-normal text-[var(--text-muted)]">
                              {ch.paragraphs.length} 段 · {formatCharCount(ch.charCount)}
                            </div>
                          </div>
                          {hitCount > 0 && (
                            <span className="shrink-0 rounded-full bg-[var(--accent-gold)] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                              {hitCount}
                            </span>
                          )}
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
                    <div className="flex shrink-0 items-center gap-1.5 text-[11px]">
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
                        disabled={selectedIndices.length === 0}
                        className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1 font-medium text-[var(--text-secondary)] hover:border-[var(--accent-terracotta)] hover:text-[var(--accent-terracotta)] disabled:opacity-40"
                      >
                        清空选段
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 space-y-2.5 overflow-y-auto px-4 py-4 sm:px-5">
                    {activeChapter?.paragraphs.map((para, idx) => {
                      const isSelected = selectedIndices.includes(idx);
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
                            {renderHighlightedText(para, searchQuery)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </main>
              </div>

              {/* Bottom Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-3 sm:px-6">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">
                    已选 {sortedSelectedIndices.length} 段 · 共 {selectedChars} 字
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
                      ? '字数适中，适合深度拆解'
                      : lengthStatus === 'long'
                        ? '篇幅较长，AI 将自动分批（每批 2 段）逐段深解，最多支持 12 段'
                        : '建议 300–2500 字效果最佳'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Passage count picker */}
                  <div className="inline-flex items-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-0.5 text-[11px]">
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
                    disabled={selectedIndices.length === 0 || generatingAi}
                    onClick={() => void handleGenerateOffline()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-ultramarine)]/50 bg-[color-mix(in_srgb,var(--accent-ultramarine)_10%,var(--bg-surface))] px-3.5 py-2 text-xs font-semibold text-[var(--accent-ultramarine)] transition hover:bg-[var(--accent-ultramarine)] hover:text-white disabled:opacity-45"
                  >
                    <FileText className="h-3.5 w-3.5" /> 离线即时生成细读
                  </button>

                  <button
                    type="button"
                    disabled={selectedIndices.length === 0 || generatingAi}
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
