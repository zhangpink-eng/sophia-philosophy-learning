import React, { useEffect, useRef, useState } from 'react';
import { Loader2, MessageSquareText, Send, Settings2, Trash2, X } from 'lucide-react';
import type { Philosopher } from '../../types/philosophy';
import {
  buildSocraticSystemPrompt,
  callChatCompletion,
  isAiConfigured,
  loadAiConfig,
  type AiConfig,
  type ChatMessage,
} from '../../services/aiClient';
import { generateOfflineSocraticReply, getStarterQuestions } from '../../data/agoraDebates';
import { AiSettingsModal } from './AiSettingsModal';
import { RichPhilosophyText } from '../reading/RichPhilosophyText';

export interface PassageChatContext {
  workTitle: string;
  marker: string;
  heading: string;
  chinese: string;
  original?: string;
}

interface Props {
  philosopher: Philosopher;
  open: boolean;
  onClose: () => void;
  passageContext?: PassageChatContext;
}

interface UiMsg {
  role: 'user' | 'assistant';
  content: string;
}

export const SocraticChatDrawer: React.FC<Props> = ({
  philosopher,
  open,
  onClose,
  passageContext,
}) => {
  const [config, setConfig] = useState<AiConfig>(() => loadAiConfig());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [style, setStyle] = useState<'socratic' | 'direct'>('socratic');
  const [messages, setMessages] = useState<UiMsg[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages([]);
    setError(null);
    setInput('');
  }, [philosopher.id, passageContext?.marker]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!open) return null;

  const live = isAiConfigured(config);
  const starters = passageContext
    ? [
        `请结合你当时的处境，解释「${passageContext.heading}」这一段最核心的用意？`,
        `如果放在今天，这段话最容易被读者误读成什么意思？`,
        `我要反驳你这一段里的核心前提，你会怎么回应？`,
      ]
    : getStarterQuestions(philosopher);

  const sendMessage = async (textRaw: string) => {
    const text = textRaw.trim();
    if (!text || loading) return;
    setError(null);
    setInput('');

    const nextHistory: UiMsg[] = [...messages, { role: 'user', content: text }];
    setMessages(nextHistory);
    setLoading(true);

    try {
      if (!live) {
        const baseReply = generateOfflineSocraticReply(
          philosopher,
          text,
          style,
          Math.floor(messages.length / 2),
        );
        const demoReply = passageContext
          ? `围绕 ${passageContext.workTitle}（${passageContext.marker} · ${passageContext.heading}），我想先反问你：\n\n${baseReply}`
          : baseReply;
        await new Promise((r) => setTimeout(r, 260));
        setMessages([...nextHistory, { role: 'assistant', content: demoReply }]);
      } else {
        const ctxNote = passageContext
          ? `\n\n【当前用户正在细读你的以下段落，请紧扣这段文字回应】\n著作：${passageContext.workTitle}（${passageContext.marker} · ${passageContext.heading}）\n正文：${passageContext.chinese}${passageContext.original ? `\n原文：${passageContext.original}` : ''}`
          : '';
        const apiMessages: ChatMessage[] = [
          {
            role: 'system',
            content: `${buildSocraticSystemPrompt(philosopher, style)}${ctxNote}`,
          },
          ...nextHistory.map((m) => ({ role: m.role, content: m.content })),
        ];
        const reply = await callChatCompletion(config, apiMessages);
        setMessages([...nextHistory, { role: 'assistant', content: reply }]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '对话请求失败，请检查接口配置。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`向${philosopher.name}发问`}
      >
        <aside
          className="card-editorial flex h-full w-full max-w-lg flex-col overflow-hidden border-l border-[var(--border-color)]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="border-b border-[var(--border-color)] px-5 py-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[color-mix(in_srgb,var(--accent-ultramarine)_14%,transparent)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-ultramarine)]">
                    <MessageSquareText className="h-3 w-3" /> 苏格拉底对话室
                  </span>
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(true)}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-page)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                  >
                    <Settings2 className="h-3 w-3" />
                    {live ? `已连 ${config.model}` : '离线演示 · 点此配置 AI'}
                  </button>
                </div>
                <h2 className="font-serif-editorial mt-2 text-lg font-bold text-[var(--text-primary)]">
                  与「{philosopher.name}」对话
                </h2>
              </div>
              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setMessages([]);
                      setError(null);
                    }}
                    className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-terracotta)]"
                    title="清空对话"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                  aria-label="关闭对话抽屉"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="mt-3 flex gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => setStyle('socratic')}
                className="rounded-lg border px-3 py-1 font-medium transition"
                style={{
                  backgroundColor:
                    style === 'socratic'
                      ? 'color-mix(in srgb, var(--accent-gold) 16%, var(--bg-surface))'
                      : 'var(--bg-page)',
                  borderColor: style === 'socratic' ? 'var(--accent-gold)' : 'var(--border-color)',
                  color: style === 'socratic' ? 'var(--accent-gold)' : 'var(--text-secondary)',
                }}
              >
                产婆术反问（启发思考）
              </button>
              <button
                type="button"
                onClick={() => setStyle('direct')}
                className="rounded-lg border px-3 py-1 font-medium transition"
                style={{
                  backgroundColor:
                    style === 'direct'
                      ? 'color-mix(in srgb, var(--accent-ultramarine) 16%, var(--bg-surface))'
                      : 'var(--bg-page)',
                  borderColor: style === 'direct' ? 'var(--accent-ultramarine)' : 'var(--border-color)',
                  color: style === 'direct' ? 'var(--accent-ultramarine)' : 'var(--text-secondary)',
                }}
              >
                直白精讲（清晰拆解）
              </button>
            </div>
          </div>

          {/* Chat body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {passageContext && (
              <div className="rounded-xl border border-[var(--accent-gold)]/35 bg-[color-mix(in_srgb,var(--accent-gold)_8%,var(--bg-surface))] p-3 text-xs">
                <div className="font-semibold text-[var(--accent-gold)]">
                  当前细读锚点 · {passageContext.workTitle}（{passageContext.marker}）
                </div>
                <p className="mt-1 line-clamp-2 text-[var(--text-secondary)]">
                  {passageContext.chinese.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1').replace(/\*\*/g, '')}
                </p>
              </div>
            )}
            {messages.length === 0 && (
              <div className="space-y-4">
                <div className="subtle-surface rounded-2xl p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                  <p className="font-serif-editorial text-sm font-semibold text-[var(--text-primary)]">
                    “{philosopher.oneLineQuestion}”
                  </p>
                  <p className="mt-2">
                    {live
                      ? `已接入 ${config.model}。你可以直接追问书中没读懂的概念，或抛出一个现代难题考考他。`
                      : '当前为无 Key 离线演示模式，点击下方任意问题即可体验苏格拉底反问引导；若想开启无剧本深度对谈，可随时点击顶部配置你自己的 API Key。'}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-[11px] font-semibold text-[var(--text-muted)]">一键破冰提问</div>
                  {starters.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendMessage(q)}
                      className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2.5 text-left text-xs leading-relaxed text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                    >
                      “{q}”
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className="max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed"
                  style={
                    m.role === 'user'
                      ? {
                          backgroundColor: 'var(--accent-ultramarine)',
                          color: '#ffffff',
                        }
                      : {
                          backgroundColor: 'var(--bg-subtle)',
                          border: '1px solid var(--border-color)',
                          color: 'var(--text-primary)',
                        }
                  }
                >
                  {m.role === 'assistant' ? (
                    <RichPhilosophyText text={m.content} />
                  ) : (
                    m.content
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--accent-gold)]" />
                {philosopher.name} 正在沉思回应…
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-[var(--accent-terracotta)]/40 bg-[color-mix(in_srgb,var(--accent-terracotta)_10%,var(--bg-surface))] p-3 text-xs text-[var(--accent-terracotta)]">
                {error}
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`向 ${philosopher.name} 提出你的困惑或反驳…`}
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-terracotta)] text-white transition hover:opacity-90 disabled:opacity-45"
              aria-label="发送消息"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </aside>
      </div>

      <AiSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onConfigChange={(cfg) => setConfig(cfg)}
      />
    </>
  );
};
