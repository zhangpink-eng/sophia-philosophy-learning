import React, { useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Eye,
  EyeOff,
  KeyRound,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Unlink,
  X,
} from 'lucide-react';
import { useStudy } from '../../context/StudyContext';

export const CloudSyncModal: React.FC = () => {
  const {
    syncOpen,
    setSyncOpen,
    syncState,
    connectCloudSync,
    syncCloudNow,
    disconnectCloudSync,
    setCloudIncludeAiConfig,
    deleteCloudVault,
  } = useStudy();

  const [spaceName, setSpaceName] = useState('');
  const [passphrase, setPassphrase] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [includeAi, setIncludeAi] = useState(false);
  const [localMsg, setLocalMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!syncOpen) return null;

  const isConnected = syncState.status !== 'disconnected';
  const isSyncing = syncState.status === 'syncing' || busy;

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalMsg(null);
    setBusy(true);
    try {
      const res = await connectCloudSync(spaceName, passphrase, includeAi);
      setLocalMsg({ ok: res.ok, text: res.message });
      if (res.ok) {
        setPassphrase('');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSyncNow = async () => {
    setLocalMsg(null);
    setBusy(true);
    try {
      const res = await syncCloudNow();
      setLocalMsg({ ok: res.ok, text: res.message });
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteCloud = async () => {
    setLocalMsg(null);
    setBusy(true);
    try {
      const res = await deleteCloudVault();
      setLocalMsg({ ok: res.ok, text: res.message });
      if (res.ok) setConfirmDelete(false);
    } finally {
      setBusy(false);
    }
  };

  const handleDisconnect = () => {
    disconnectCloudSync();
    setConfirmDelete(false);
    setLocalMsg({ ok: true, text: '已退出本机云同步，所有本地学习记录完整保留。' });
  };

  const statusMeta = (() => {
    switch (syncState.status) {
      case 'syncing':
        return { label: '正在加密同步…', color: 'var(--accent-ultramarine)' };
      case 'synced':
        return { label: '已与云端同步', color: 'var(--accent-sage)' };
      case 'error':
        return { label: '同步异常', color: 'var(--accent-terracotta)' };
      case 'idle':
        return { label: '已连接 · 待同步', color: 'var(--accent-gold)' };
      default:
        return { label: '未连接云同步', color: 'var(--text-muted)' };
    }
  })();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={() => setSyncOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="端到端加密云同步"
    >
      <div
        className="card-editorial w-full max-w-md space-y-5 rounded-3xl p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-ultramarine)]">
              <ShieldCheck className="h-4 w-4" /> 零知识端到端加密（AES-256-GCM）
            </div>
            <h2 className="font-serif-editorial text-xl font-bold text-[var(--text-primary)]">
              跨设备云同步 · 爱智之径
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setSyncOpen(false)}
            className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            aria-label="关闭云同步弹窗"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Status banner */}
        <div
          className="flex items-center justify-between rounded-2xl border px-4 py-2.5 text-xs"
          style={{
            borderColor: `color-mix(in srgb, ${statusMeta.color} 38%, var(--border-color))`,
            backgroundColor: `color-mix(in srgb, ${statusMeta.color} 9%, var(--bg-surface))`,
          }}
        >
          <span className="inline-flex items-center gap-2 font-semibold" style={{ color: statusMeta.color }}>
            {syncState.status === 'disconnected' ? (
              <CloudOff className="h-4 w-4" />
            ) : syncState.status === 'syncing' ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : syncState.status === 'synced' ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <Cloud className="h-4 w-4" />
            )}
            {statusMeta.label}
          </span>
          {isConnected && syncState.lastRevision > 0 && (
            <span className="text-[11px] text-[var(--text-muted)]">v{syncState.lastRevision}</span>
          )}
        </div>

        {/* Feedback */}
        {(localMsg || syncState.error) && (
          <div
            className="rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed"
            style={{
              borderColor:
                localMsg && localMsg.ok ? 'var(--accent-sage)' : 'var(--accent-terracotta)',
              backgroundColor:
                localMsg && localMsg.ok
                  ? 'color-mix(in srgb, var(--accent-sage) 10%, var(--bg-surface))'
                  : 'color-mix(in srgb, var(--accent-terracotta) 10%, var(--bg-surface))',
              color:
                localMsg && localMsg.ok ? 'var(--accent-sage)' : 'var(--accent-terracotta)',
            }}
          >
            {localMsg ? localMsg.text : syncState.error}
          </div>
        )}

        {!isConnected ? (
          <form onSubmit={handleConnect} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--text-secondary)]">
                同步空间名（4–64 字符，不区分大小写）
              </label>
              <input
                type="text"
                value={spaceName}
                onChange={(e) => setSpaceName(e.target.value)}
                placeholder="例如：my-study-2026"
                autoComplete="username"
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--text-secondary)]">
                同步口令（至少 8 位，仅本地用于派生加密密钥）
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={passphrase}
                  onChange={(e) => setPassphrase(e.target.value)}
                  placeholder="请输入专属口令"
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] py-2.5 pl-3.5 pr-10 text-sm text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  aria-label={showPass ? '隐藏口令' : '显示口令'}
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <label className="subtle-surface flex cursor-pointer items-start gap-2.5 rounded-xl p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              <input
                type="checkbox"
                checked={includeAi}
                onChange={(e) => setIncludeAi(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent-gold)]"
              />
              <span>
                <strong className="inline-flex items-center gap-1 text-[var(--text-primary)]">
                  <KeyRound className="h-3.5 w-3.5 text-[var(--accent-gold)]" /> 同时端到端加密同步 AI 接口配置
                </strong>
                <span className="mt-0.5 block text-[11px] text-[var(--text-muted)]">
                  默认关闭以保护你的 API Key。勾选后密钥仍仅以密文形式存于云端。
                </span>
              </span>
            </label>

            <div className="subtle-surface space-y-1 rounded-xl p-3 text-[11px] leading-relaxed text-[var(--text-muted)]">
              <p>· 无需注册账号，在手机、平板、电脑输入相同空间名与口令即可自动无损合并进度与笔记。</p>
              <p>· 可与《道枢 · 东方生命科学》共用同一组空间名与口令，云端按独立命名空间隔离，绝不串库。</p>
              <p>· 口令永不上传服务器，遗忘口令将无法解密历史密文，请妥善保存。</p>
            </div>

            <button
              type="submit"
              disabled={isSyncing}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-ultramarine)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
            >
              {isSyncing ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Cloud className="h-4 w-4" />}
              {isSyncing ? '正在派生密钥并同步…' : '连接并立即双向同步'}
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="subtle-surface space-y-2 rounded-2xl p-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-muted)]">当前空间</span>
                <span className="font-mono font-semibold text-[var(--text-primary)]">
                  {syncState.spaceName}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-muted)]">上次同步</span>
                <span className="text-[var(--text-primary)]">
                  {syncState.lastSyncedAt
                    ? new Date(syncState.lastSyncedAt).toLocaleString('zh-CN')
                    : '尚未完成'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-muted)]">数据隔离域</span>
                <span className="font-mono text-[11px] text-[var(--accent-ultramarine)]">
                  sophia (爱智之径)
                </span>
              </div>
            </div>

            <label className="subtle-surface flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-xs">
              <span className="font-medium text-[var(--text-primary)]">
                同时加密同步 AI 接口配置（含 API Key）
              </span>
              <input
                type="checkbox"
                checked={syncState.includeAiConfig}
                onChange={(e) => setCloudIncludeAiConfig(e.target.checked)}
                className="h-4 w-4 shrink-0 accent-[var(--accent-gold)]"
              />
            </label>

            <button
              type="button"
              onClick={handleSyncNow}
              disabled={isSyncing}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-sage)] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} />
              {isSyncing ? '同步中…' : '立即双向同步'}
            </button>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleDisconnect}
                disabled={isSyncing}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
              >
                <Unlink className="h-3.5 w-3.5" /> 退出本机同步
              </button>

              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  disabled={isSyncing}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--accent-terracotta)]/45 bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--accent-terracotta)] transition hover:bg-[color-mix(in_srgb,var(--accent-terracotta)_8%,var(--bg-surface))]"
                >
                  <Trash2 className="h-3.5 w-3.5" /> 删除云端副本
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleDeleteCloud}
                  disabled={isSyncing}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-terracotta)] px-3 py-2 text-xs font-semibold text-white transition hover:opacity-90"
                >
                  <Trash2 className="h-3.5 w-3.5" /> 确认永久删除
                </button>
              )}
            </div>
            {confirmDelete && (
              <p className="text-center text-[11px] text-[var(--accent-terracotta)]">
                将删除云端密文副本并断开本机连接，本地浏览器数据不会被删除。
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="ml-2 underline"
                >
                  取消
                </button>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
