import React, { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, KeyRound, Loader2, Trash2, X } from 'lucide-react';
import {
  AI_PROVIDER_PRESETS,
  callChatCompletion,
  clearAiConfig,
  loadAiConfig,
  saveAiConfig,
  type AiConfig,
  type AiProviderId,
} from '../../services/aiClient';

interface Props {
  open: boolean;
  onClose: () => void;
  onConfigChange: (cfg: AiConfig) => void;
}

export const AiSettingsModal: React.FC<Props> = ({ open, onClose, onConfigChange }) => {
  const [draft, setDraft] = useState<AiConfig>(() => loadAiConfig());
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  if (!open) return null;

  const activePreset =
    AI_PROVIDER_PRESETS.find((p) => p.id === draft.providerId) ?? AI_PROVIDER_PRESETS[0];

  const handleProviderChange = (providerId: AiProviderId) => {
    const preset = AI_PROVIDER_PRESETS.find((p) => p.id === providerId);
    if (!preset) return;
    setStatus(null);
    setDraft((prev) => ({
      ...prev,
      providerId,
      baseUrl: preset.baseUrl,
      model: preset.defaultModel,
    }));
  };

  const handleTest = async () => {
    setTesting(true);
    setStatus(null);
    try {
      const reply = await callChatCompletion(
        draft,
        [{ role: 'user', content: '请用四个字回复：连接成功。' }],
        { maxTokens: 1024, autoContinue: false },
      );
      setStatus({ ok: true, msg: `测试通过！模型回复：${reply.slice(0, 40)}` });
    } catch (err) {
      setStatus({ ok: false, msg: err instanceof Error ? err.message : '连接测试失败。' });
    } finally {
      setTesting(false);
    }
  };

  const handleSave = () => {
    saveAiConfig(draft);
    onConfigChange(draft);
    setStatus({ ok: true, msg: '配置已保存在本地浏览器，不会上传到任何第三方服务器。' });
    setTimeout(() => {
      onClose();
    }, 350);
  };

  const handleClear = () => {
    clearAiConfig();
    const empty = { ...draft, apiKey: '' };
    setDraft(empty);
    onConfigChange(empty);
    setStatus({ ok: true, msg: '已清除本地 API Key，已切回完全离线演示模式。' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="BYOK AI 接口配置"
    >
      <div
        className="card-editorial animate-fade-up w-full max-w-lg overflow-hidden rounded-2xl"
        style={{ boxShadow: 'var(--shadow-popover)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[var(--border-color)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--accent-ultramarine)_14%,transparent)] text-[var(--accent-ultramarine)]">
              <KeyRound className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
                AI 苏格拉底接口配置（可选 BYOK）
              </h2>
              <p className="text-[11px] text-[var(--text-muted)]">
                密钥仅保存在你的本地浏览器，直连你所选的 API 服务商
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
            aria-label="关闭配置弹窗"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5 text-sm">
          {/* Provider selector */}
          <div>
            <label className="text-xs font-semibold text-[var(--text-secondary)]">选择模型服务商</label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {AI_PROVIDER_PRESETS.map((p) => {
                const isAct = draft.providerId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleProviderChange(p.id)}
                    className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
                    style={{
                      backgroundColor: isAct
                        ? 'var(--accent-ultramarine)'
                        : 'var(--bg-page)',
                      borderColor: isAct ? 'var(--accent-ultramarine)' : 'var(--border-color)',
                      color: isAct ? '#fff' : 'var(--text-secondary)',
                    }}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-[11px] text-[var(--text-muted)]">{activePreset.note}</p>
          </div>

          {/* Base URL */}
          <div>
            <label className="text-xs font-semibold text-[var(--text-secondary)]">
              API Base URL（OpenAI 兼容端点）
            </label>
            <input
              value={draft.baseUrl}
              onChange={(e) => setDraft((d) => ({ ...d, baseUrl: e.target.value }))}
              placeholder="https://api.deepseek.com/v1"
              className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-ultramarine)] focus:outline-none"
            />
          </div>

          {/* Model */}
          <div>
            <label className="text-xs font-semibold text-[var(--text-secondary)]">模型名称</label>
            <input
              value={draft.model}
              onChange={(e) => setDraft((d) => ({ ...d, model: e.target.value }))}
              placeholder="deepseek-chat"
              className="mt-1.5 w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-ultramarine)] focus:outline-none"
            />
            {activePreset.models.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {activePreset.models.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setDraft((d) => ({ ...d, model: m }))}
                    className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)] hover:text-[var(--accent-gold)]"
                  >
                    {m}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* API Key */}
          <div>
            <label className="text-xs font-semibold text-[var(--text-secondary)]">API Key</label>
            <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-2 focus-within:border-[var(--accent-ultramarine)]">
              <input
                type={showKey ? 'text' : 'password'}
                value={draft.apiKey}
                onChange={(e) => setDraft((d) => ({ ...d, apiKey: e.target.value }))}
                placeholder="sk-...（留空时可完整使用离线演示剧场）"
                className="w-full bg-transparent text-xs text-[var(--text-primary)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowKey((s) => !s)}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                aria-label={showKey ? '隐藏密钥' : '显示密钥'}
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {status && (
            <div
              className="flex items-start gap-2 rounded-xl border px-3 py-2.5 text-xs leading-relaxed"
              style={{
                backgroundColor: status.ok
                  ? 'color-mix(in srgb, var(--accent-sage) 12%, var(--bg-surface))'
                  : 'color-mix(in srgb, var(--accent-terracotta) 12%, var(--bg-surface))',
                borderColor: status.ok ? 'var(--accent-sage)' : 'var(--accent-terracotta)',
                color: status.ok ? 'var(--accent-sage)' : 'var(--accent-terracotta)',
              }}
            >
              {status.ok && <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />}
              <span>{status.msg}</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-color)] bg-[var(--bg-subtle)]/45 px-5 py-3.5">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleTest}
              disabled={testing || !draft.apiKey.trim()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-ultramarine)] disabled:opacity-50"
            >
              {testing && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              测试连接
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--accent-terracotta)]"
            >
              <Trash2 className="h-3.5 w-3.5" /> 清除密钥
            </button>
          </div>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-[var(--accent-ultramarine)] px-4 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
          >
            保存配置
          </button>
        </div>
      </div>
    </div>
  );
};
