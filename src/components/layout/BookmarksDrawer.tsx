import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookMarked, CheckCircle2, Cloud, Download, Quote, RefreshCw, Upload, X } from 'lucide-react';
import { ERAS } from '../../data/eras';
import { PHILOSOPHERS, PHILOSOPHER_MAP } from '../../data/philosophers';
import { GLOSSARY_MAP } from '../../data/glossary';
import { useStudy } from '../../context/StudyContext';

export const BookmarksDrawer: React.FC = () => {
  const {
    drawerOpen,
    setDrawerOpen,
    completedPhilosophers,
    bookmarkedPhilosophers,
    bookmarkedTerms,
    bookmarkedQuotes,
    experimentResults,
    togglePhilosopherBookmark,
    toggleTermBookmark,
    toggleQuoteBookmark,
    exportStudyData,
    importStudyData,
    setSyncOpen,
    syncState,
    syncCloudNow,
  } = useStudy();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);

  if (!drawerOpen) return null;

  const pct = Math.round((completedPhilosophers.length / PHILOSOPHERS.length) * 100);

  const handleExport = () => {
    const json = exportStudyData();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sophia-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice({ ok: true, text: '已导出学习进度与收藏备份文件（JSON）。' });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = importStudyData(text);
      setNotice({ ok: res.ok, text: res.message });
    } catch {
      setNotice({ ok: false, text: '读取文件失败，请重试。' });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={() => setDrawerOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="学习进度与收藏"
    >
      <aside
        className="card-editorial flex h-full w-full max-w-md flex-col overflow-hidden border-l border-[var(--border-color)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-color)] px-5 py-4">
          <div>
            <h2 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
              我的研读与收藏
            </h2>
            <p className="text-xs text-[var(--text-muted)]">数据保存于本地浏览器，支持 JSON 跨设备迁移</p>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <Link
            to="/review"
            onClick={() => setDrawerOpen(false)}
            className="flex items-center justify-between rounded-2xl border border-[var(--accent-gold)]/40 bg-[color-mix(in_srgb,var(--accent-gold)_11%,var(--bg-surface))] px-4 py-3 text-xs font-semibold text-[var(--accent-gold)] transition hover:border-[var(--accent-gold)]"
          >
            <span className="inline-flex items-center gap-2">
              <BookMarked className="h-4 w-4" /> 进入个人书房（闪卡复习 & 导出 Markdown）
            </span>
            <span>→</span>
          </Link>

          {/* Overall progress */}
          <div className="subtle-surface rounded-2xl p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-[var(--text-primary)]">通史研读总进度</span>
              <span className="font-serif-editorial font-bold text-[var(--accent-terracotta)]">
                {completedPhilosophers.length} / {PHILOSOPHERS.length} ({pct}%)
              </span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--border-color)]">
              <div
                className="h-full rounded-full bg-[var(--accent-terracotta)] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-3 text-xs text-[var(--text-secondary)]">
              已完成思想实验：<strong>{Object.keys(experimentResults).length} / 10</strong>
            </div>

            <div className="mt-4 space-y-2">
              {ERAS.map((era) => {
                const done = era.philosopherIds.filter((id) => completedPhilosophers.includes(id)).length;
                const total = era.philosopherIds.length;
                return (
                  <Link
                    key={era.id}
                    to={`/era/${era.id}`}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center gap-2 text-xs hover:text-[var(--accent-gold)]"
                  >
                    <span className="w-6 font-serif-editorial font-bold text-[var(--text-muted)]">
                      {era.roman}.
                    </span>
                    <span className="flex-1 truncate text-[var(--text-primary)]">{era.title}</span>
                    <span className="text-[var(--text-muted)]">
                      {done}/{total}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Saved philosophers */}
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
              <Bookmark className="h-3.5 w-3.5 text-[var(--accent-gold)]" /> 收藏的哲学家 ({bookmarkedPhilosophers.length})
            </div>
            {bookmarkedPhilosophers.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">在哲学家学习页右上角点击收藏书签即可加入。</p>
            ) : (
              <div className="space-y-2">
                {bookmarkedPhilosophers.map((pid) => {
                  const p = PHILOSOPHER_MAP[pid];
                  if (!p) return null;
                  return (
                    <div key={pid} className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2">
                      <Link
                        to={`/philosopher/${pid}`}
                        onClick={() => setDrawerOpen(false)}
                        className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
                      >
                        {completedPhilosophers.includes(pid) && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                        )}
                        {p.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => togglePhilosopherBookmark(pid)}
                        className="text-xs text-[var(--text-muted)] hover:text-[var(--accent-terracotta)]"
                      >
                        移除
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Saved terms */}
          <div>
            <div className="mb-2 text-xs font-semibold text-[var(--text-secondary)]">
              收藏的术语 ({bookmarkedTerms.length})
            </div>
            {bookmarkedTerms.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">点击正文里的金色虚线术语或浏览词典即可收藏。</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {bookmarkedTerms.map((tid) => {
                  const t = GLOSSARY_MAP[tid];
                  if (!t) return null;
                  return (
                    <span
                      key={tid}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1 text-xs"
                    >
                      <Link
                        to={`/glossary?q=${encodeURIComponent(t.term)}`}
                        onClick={() => setDrawerOpen(false)}
                        className="font-medium text-[var(--accent-gold)] hover:underline"
                      >
                        {t.term}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleTermBookmark(tid)}
                        className="text-[var(--text-muted)] hover:text-[var(--accent-terracotta)]"
                      >
                        ×
                      </button>
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* Saved quotes */}
          <div>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
              <Quote className="h-3.5 w-3.5 text-[var(--accent-terracotta)]" /> 收藏的原典金句 ({bookmarkedQuotes.length})
            </div>
            {bookmarkedQuotes.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">在“第三层：原典溯源”中收藏打动你的句子。</p>
            ) : (
              <div className="space-y-2.5">
                {bookmarkedQuotes.map((q) => (
                  <div key={q.id} className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3 text-xs">
                    <p className="font-serif-editorial text-sm leading-relaxed text-[var(--text-primary)]">
                      “{q.chinese}”
                    </p>
                    <div className="mt-2 flex items-center justify-between text-[var(--text-muted)]">
                      <Link
                        to={`/philosopher/${q.philosopherId}`}
                        onClick={() => setDrawerOpen(false)}
                        className="hover:text-[var(--accent-gold)]"
                      >
                        —— {q.philosopherName} · {q.source}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleQuoteBookmark(q)}
                        className="hover:text-[var(--accent-terracotta)]"
                      >
                        移除
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Backup / Restore footer */}
        <div className="space-y-2.5 border-t border-[var(--border-color)] bg-[var(--bg-subtle)]/50 px-5 py-4">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2 text-xs">
            <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-[var(--text-secondary)]">
              <Cloud className="h-3.5 w-3.5 shrink-0 text-[var(--accent-ultramarine)]" />
              <span className="truncate">
                {syncState.status === 'disconnected'
                  ? '端到端加密云同步：未连接'
                  : syncState.status === 'syncing'
                    ? '云端加密同步中…'
                    : syncState.status === 'error'
                      ? '云同步异常'
                      : `已连：${syncState.spaceName}`}
              </span>
            </span>
            <div className="flex shrink-0 items-center gap-1.5">
              {syncState.status !== 'disconnected' && (
                <button
                  type="button"
                  onClick={() => void syncCloudNow()}
                  className="rounded-lg border border-[var(--border-color)] px-2 py-1 text-[11px] font-medium text-[var(--accent-sage)] hover:border-[var(--accent-sage)]"
                >
                  <RefreshCw className={`h-3 w-3 ${syncState.status === 'syncing' ? 'animate-spin' : ''}`} />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  setSyncOpen(true);
                }}
                className="rounded-lg bg-[var(--accent-ultramarine)] px-2.5 py-1 text-[11px] font-semibold text-white hover:opacity-90"
              >
                {syncState.status === 'disconnected' ? '开启同步' : '管理'}
              </button>
            </div>
          </div>

          {notice && (
            <div
              className="rounded-lg border px-3 py-2 text-xs leading-relaxed"
              style={{
                backgroundColor: notice.ok
                  ? 'color-mix(in srgb, var(--accent-sage) 12%, var(--bg-surface))'
                  : 'color-mix(in srgb, var(--accent-terracotta) 12%, var(--bg-surface))',
                borderColor: notice.ok ? 'var(--accent-sage)' : 'var(--accent-terracotta)',
                color: notice.ok ? 'var(--accent-sage)' : 'var(--accent-terracotta)',
              }}
            >
              {notice.text}
            </div>
          )}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <Download className="h-3.5 w-3.5" /> 导出 JSON 备份
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-ultramarine)] hover:text-[var(--accent-ultramarine)]"
            >
              <Upload className="h-3.5 w-3.5" /> 导入备份恢复
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={handleImportFile}
            />
          </div>
        </div>
      </aside>
    </div>
  );
};
