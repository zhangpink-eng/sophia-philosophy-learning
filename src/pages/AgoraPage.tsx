import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Landmark,
  Loader2,
  MessageSquareText,
  Play,
  RotateCcw,
  Send,
  Settings2,
  Sparkles,
  Swords,
} from 'lucide-react';
import { ERAS } from '../data/eras';
import { PHILOSOPHER_MAP } from '../data/philosophers';
import {
  HOT_DEBATE_TOPICS,
  OFFLINE_DEBATES,
  generateOfflineSocraticReply,
  getStarterQuestions,
} from '../data/agoraDebates';
import {
  buildDebateTurnPrompt,
  buildSocraticSystemPrompt,
  callChatCompletion,
  isAiConfigured,
  loadAiConfig,
  type AiConfig,
  type ChatMessage,
} from '../services/aiClient';
import { AiSettingsModal } from '../components/agora/AiSettingsModal';
import { RichPhilosophyText } from '../components/reading/RichPhilosophyText';

interface LiveTurn {
  speakerName: string;
  speakerId: string;
  side: 'left' | 'right' | 'user';
  text: string;
}

const AGORA_PORTRAITS: Record<string, { mp4: string; poster: string }> = {
  socrates: {
    mp4: './video/sophia-portrait-socrates.mp4',
    poster: './video/sophia-portrait-socrates.jpg',
  },
  kant: {
    mp4: './video/sophia-portrait-kant.mp4',
    poster: './video/sophia-portrait-kant.jpg',
  },
};

export const AgoraPage: React.FC = () => {
  const [config, setConfig] = useState<AiConfig>(() => loadAiConfig());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [tab, setTab] = useState<'debate' | 'tutor'>('debate');

  // Offline debate theater state
  const [scriptIdx, setScriptIdx] = useState(0);
  const [shownTurns, setShownTurns] = useState(2);
  const [vote, setVote] = useState<'left' | 'right' | 'middle' | null>(null);

  // Live AI debate state
  const [leftId, setLeftId] = useState('kant');
  const [rightId, setRightId] = useState('chalmers');
  const [topic, setTopic] = useState(HOT_DEBATE_TOPICS[0]);
  const [liveTurns, setLiveTurns] = useState<LiveTurn[]>([]);
  const [liveLoading, setLiveLoading] = useState(false);
  const [liveError, setLiveError] = useState<string | null>(null);
  const [audienceInput, setAudienceInput] = useState('');

  // 1-on-1 Tutor state
  const [tutorId, setTutorId] = useState('socrates');
  const [tutorStyle, setTutorStyle] = useState<'socratic' | 'direct'>('socratic');
  const [tutorMsgs, setTutorMsgs] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [tutorInput, setTutorInput] = useState('');
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorErr, setTutorErr] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  const live = isAiConfigured(config);
  const script = OFFLINE_DEBATES[scriptIdx];
  const scriptLeft = PHILOSOPHER_MAP[script.leftId];
  const scriptRight = PHILOSOPHER_MAP[script.rightId];
  const tutorPhil = PHILOSOPHER_MAP[tutorId];
  const leftPhil = PHILOSOPHER_MAP[leftId];
  const rightPhil = PHILOSOPHER_MAP[rightId];

  const handleSelectScript = (idx: number) => {
    setScriptIdx(idx);
    setShownTurns(2);
    setVote(null);
  };

  const runLiveDebateTurn = async (nextSide: 'left' | 'right', history: LiveTurn[]) => {
    const speaker = nextSide === 'left' ? leftPhil : rightPhil;
    const opponent = nextSide === 'left' ? rightPhil : leftPhil;
    if (!speaker || !opponent) return;

    setLiveLoading(true);
    setLiveError(null);
    try {
      const apiMsgs = buildDebateTurnPrompt(
        speaker,
        opponent,
        topic,
        history.map((h) => ({ speakerName: h.speakerName, text: h.text })),
      );
      const reply = await callChatCompletion(config, apiMsgs);
      setLiveTurns([
        ...history,
        {
          speakerName: speaker.name,
          speakerId: speaker.id,
          side: nextSide,
          text: reply,
        },
      ]);
    } catch (err) {
      setLiveError(err instanceof Error ? err.message : '生成辩论发言失败。');
    } finally {
      setLiveLoading(false);
    }
  };

  const handleAudienceInterject = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = audienceInput.trim();
    if (!text || liveLoading) return;
    setAudienceInput('');
    const withUser: LiveTurn[] = [
      ...liveTurns,
      { speakerName: '现场观众（你）', speakerId: 'user', side: 'user', text },
    ];
    setLiveTurns(withUser);
    const nextSide =
      liveTurns.filter((t) => t.side !== 'user').length % 2 === 0 ? 'left' : 'right';
    await runLiveDebateTurn(nextSide, withUser);
  };

  const sendTutor = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || tutorLoading || !tutorPhil) return;
    setTutorInput('');
    setTutorErr(null);

    const next = [...tutorMsgs, { role: 'user' as const, content: text }];
    setTutorMsgs(next);
    setTutorLoading(true);

    try {
      if (!live) {
        await new Promise((r) => setTimeout(r, 260));
        const reply = generateOfflineSocraticReply(
          tutorPhil,
          text,
          tutorStyle,
          Math.floor(tutorMsgs.length / 2),
        );
        setTutorMsgs([...next, { role: 'assistant', content: reply }]);
      } else {
        const apiMsgs: ChatMessage[] = [
          { role: 'system', content: buildSocraticSystemPrompt(tutorPhil, tutorStyle) },
          ...next.map((m) => ({ role: m.role, content: m.content })),
        ];
        const reply = await callChatCompletion(config, apiMsgs);
        setTutorMsgs([...next, { role: 'assistant', content: reply }]);
      }
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
    } catch (err) {
      setTutorErr(err instanceof Error ? err.message : '对话请求失败。');
    } finally {
      setTutorLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ultramarine)]">
            <Landmark className="h-4 w-4" /> The Agora · V3.5 对话与辩论
          </div>
          <h1 className="font-serif-editorial mt-1.5 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            雅典广场：苏格拉底助教与跨时空辩论场
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            哲学的本质是活的对话。未配置密钥时可即刻体验 <strong>4 场离线精选跨时空辩论</strong>与产婆术引导；配置自有 API Key 后，即可让任意两位哲学家围绕现代议题实时交锋。
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
        >
          <Settings2 className="h-4 w-4 text-[var(--accent-gold)]" />
          {live ? `已连接：${config.model}` : '配置 AI 密钥（可选 BYOK）'}
        </button>
      </div>

      {/* Tabs */}
      <div className="inline-flex rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-1 text-sm">
        <button
          type="button"
          onClick={() => setTab('debate')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-medium transition ${
            tab === 'debate'
              ? 'bg-[var(--accent-terracotta)] text-white'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Swords className="h-4 w-4" /> 跨时空辩论场
        </button>
        <button
          type="button"
          onClick={() => setTab('tutor')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-medium transition ${
            tab === 'tutor'
              ? 'bg-[var(--accent-ultramarine)] text-white'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <MessageSquareText className="h-4 w-4" /> 苏格拉底一对一问答
        </button>
      </div>

      {tab === 'debate' && (
        <div className="space-y-10">
          {/* Offline curated scripts */}
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
                精选离线辩论剧场（即点即看）
              </h2>
              <span className="rounded-full bg-[color-mix(in_srgb,var(--accent-sage)_14%,transparent)] px-3 py-1 text-xs font-medium text-[var(--accent-sage)]">
                无需 API Key · 100% 离线可用
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {OFFLINE_DEBATES.map((d, idx) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => handleSelectScript(idx)}
                  className="card-editorial rounded-2xl p-4 text-left transition hover:-translate-y-0.5"
                  style={{
                    borderColor: scriptIdx === idx ? 'var(--accent-terracotta)' : undefined,
                    backgroundColor:
                      scriptIdx === idx
                        ? 'color-mix(in srgb, var(--accent-terracotta) 8%, var(--bg-surface))'
                        : undefined,
                  }}
                >
                  <div className="text-[11px] font-semibold text-[var(--accent-terracotta)]">
                    场次 0{idx + 1}
                  </div>
                  <div className="font-serif-editorial mt-1 text-sm font-bold text-[var(--text-primary)]">
                    {d.title}
                  </div>
                  <div className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                    {d.hook}
                  </div>
                </button>
              ))}
            </div>

            <div className="card-editorial space-y-5 rounded-3xl p-6 sm:p-8">
              <div className="border-b border-[var(--border-color)] pb-4">
                <div className="text-xs font-semibold text-[var(--accent-gold)]">本场辩题</div>
                <h3 className="font-serif-editorial mt-1 text-xl font-bold text-[var(--text-primary)]">
                  {script.topic}
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                  <Link
                    to={`/philosopher/${script.leftId}`}
                    className="rounded-full bg-[color-mix(in_srgb,var(--accent-ultramarine)_14%,transparent)] px-3 py-1 font-semibold text-[var(--accent-ultramarine)]"
                  >
                    正方：{scriptLeft?.name}
                  </Link>
                  <span className="font-serif-editorial font-bold text-[var(--text-muted)]">VS</span>
                  <Link
                    to={`/philosopher/${script.rightId}`}
                    className="rounded-full bg-[color-mix(in_srgb,var(--accent-terracotta)_14%,transparent)] px-3 py-1 font-semibold text-[var(--accent-terracotta)]"
                  >
                    反方：{scriptRight?.name}
                  </Link>
                </div>
              </div>

              <div className="space-y-4">
                {script.turns.slice(0, shownTurns).map((t, idx) => {
                  const isLeft = t.speakerId === script.leftId;
                  const sp = PHILOSOPHER_MAP[t.speakerId];
                  return (
                    <div
                      key={idx}
                      className={`animate-fade-up flex ${isLeft ? 'justify-start' : 'justify-end'}`}
                    >
                      <div
                        className="max-w-2xl rounded-2xl border p-4 text-sm leading-relaxed"
                        style={{
                          backgroundColor: isLeft
                            ? 'color-mix(in srgb, var(--accent-ultramarine) 8%, var(--bg-surface))'
                            : 'color-mix(in srgb, var(--accent-terracotta) 8%, var(--bg-surface))',
                          borderColor: isLeft
                            ? 'color-mix(in srgb, var(--accent-ultramarine) 30%, transparent)'
                            : 'color-mix(in srgb, var(--accent-terracotta) 30%, transparent)',
                        }}
                      >
                        <div className="mb-1.5 flex items-center justify-between gap-4 text-xs">
                          <span
                            className="font-serif-editorial font-bold"
                            style={{ color: isLeft ? 'var(--accent-ultramarine)' : 'var(--accent-terracotta)' }}
                          >
                            {sp?.name}
                          </span>
                          <span className="text-[10px] text-[var(--text-muted)]">{t.roundLabel}</span>
                        </div>
                        <RichPhilosophyText text={t.text} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {shownTurns < script.turns.length ? (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setShownTurns((n) => Math.min(script.turns.length, n + 2))}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-gold)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    <Play className="h-4 w-4" /> 展开下一轮交锋（已显示 {shownTurns}/{script.turns.length}）
                  </button>
                </div>
              ) : (
                <div className="subtle-surface space-y-3 rounded-2xl p-5">
                  <div className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                    {script.pollQuestion}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setVote('left')}
                      className="rounded-xl border border-[var(--accent-ultramarine)]/40 bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--accent-ultramarine)] hover:bg-[color-mix(in_srgb,var(--accent-ultramarine)_10%,var(--bg-surface))]"
                    >
                      更支持 {scriptLeft?.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => setVote('middle')}
                      className="rounded-xl border border-[var(--accent-gold)]/40 bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--accent-gold)] hover:bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))]"
                    >
                      双方各有洞见，需要综合
                    </button>
                    <button
                      type="button"
                      onClick={() => setVote('right')}
                      className="rounded-xl border border-[var(--accent-terracotta)]/40 bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--accent-terracotta)] hover:bg-[color-mix(in_srgb,var(--accent-terracotta)_10%,var(--bg-surface))]"
                    >
                      更支持 {scriptRight?.name}
                    </button>
                  </div>
                  {vote && (
                    <p className="animate-fade-up pt-1 text-sm text-[var(--text-primary)]">
                      <strong className="text-[var(--accent-sage)]">点评：</strong>
                      {script.verdicts[vote]}
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Custom Live AI Debate Arena */}
          <section className="card-editorial space-y-5 rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
                  <Sparkles className="h-3.5 w-3.5" /> 自由实时 AI 辩论台（BYOK）
                </div>
                <h2 className="font-serif-editorial mt-1 text-2xl font-bold text-[var(--text-primary)]">
                  任选两位哲学家，就任何当代问题开辩
                </h2>
              </div>
              {!live && (
                <button
                  type="button"
                  onClick={() => setSettingsOpen(true)}
                  className="rounded-xl bg-[var(--accent-ultramarine)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                >
                  配置 API Key 解锁实时辩论
                </button>
              )}
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3">
                <div className="text-[10px] font-semibold text-[var(--accent-ultramarine)]">正方哲学家</div>
                <select
                  value={leftId}
                  onChange={(e) => setLeftId(e.target.value)}
                  className="mt-1 w-full bg-transparent text-sm font-semibold text-[var(--text-primary)] focus:outline-none"
                >
                  {ERAS.map((era) => (
                    <optgroup key={era.id} label={`${era.roman}. ${era.title}`}>
                      {era.philosopherIds.map((pid) => (
                        <option key={pid} value={pid}>{PHILOSOPHER_MAP[pid]?.name}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3">
                <div className="text-[10px] font-semibold text-[var(--accent-terracotta)]">反方哲学家</div>
                <select
                  value={rightId}
                  onChange={(e) => setRightId(e.target.value)}
                  className="mt-1 w-full bg-transparent text-sm font-semibold text-[var(--text-primary)] focus:outline-none"
                >
                  {ERAS.map((era) => (
                    <optgroup key={era.id} label={`${era.roman}. ${era.title}`}>
                      {era.philosopherIds.map((pid) => (
                        <option key={pid} value={pid}>{PHILOSOPHER_MAP[pid]?.name}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="输入你想让他们辩论的现代议题…"
                className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
              />
              <div className="flex flex-wrap gap-1.5">
                {HOT_DEBATE_TOPICS.map((ht) => (
                  <button
                    key={ht}
                    type="button"
                    title={ht}
                    onClick={() => setTopic(ht)}
                    className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent-gold)]"
                  >
                    {ht.length > 14 ? `${ht.slice(0, 14)}…` : ht}
                  </button>
                ))}
              </div>
            </div>

            {(AGORA_PORTRAITS[leftId] || AGORA_PORTRAITS[rightId]) && (
              <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/70 p-2.5">
                {[leftId, rightId]
                  .filter((id, idx, arr) => Boolean(AGORA_PORTRAITS[id]) && arr.indexOf(id) === idx)
                  .map((pid) => {
                    const p = AGORA_PORTRAITS[pid];
                    const name = PHILOSOPHER_MAP[pid]?.name ?? pid;
                    return (
                      <div key={pid} className="flex items-center gap-2.5 text-xs">
                        <video
                          src={p.mp4}
                          poster={p.poster}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          className="h-14 w-12 rounded-lg border border-[var(--accent-gold)]/45 object-cover"
                          aria-label={`${name}活画肖像`}
                        />
                        <div>
                          <div className="font-serif-editorial font-bold text-[var(--text-primary)]">
                            {name} · 活画席位
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">Google Flow 微动态</div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={liveLoading || !live || leftId === rightId}
                onClick={() => {
                  setLiveTurns([]);
                  runLiveDebateTurn('left', []);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-terracotta)] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90 disabled:opacity-45"
              >
                {liveLoading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                开启实时辩论
              </button>
              {liveTurns.length > 0 && (
                <>
                  <button
                    type="button"
                    disabled={liveLoading || !live}
                    onClick={() => {
                      const nextSide =
                        liveTurns.filter((t) => t.side !== 'user').length % 2 === 0 ? 'left' : 'right';
                      runLiveDebateTurn(nextSide, liveTurns);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] px-4 py-2 text-xs font-semibold text-[var(--accent-gold)] disabled:opacity-45"
                  >
                    下一轮交锋 <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLiveTurns([])}
                    className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-color)] px-3 py-2 text-xs text-[var(--text-secondary)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> 重置
                  </button>
                </>
              )}
            </div>

            {liveError && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--accent-terracotta)]/40 bg-[color-mix(in_srgb,var(--accent-terracotta)_10%,var(--bg-surface))] p-3 text-xs text-[var(--accent-terracotta)]">
                <span>{liveError}</span>
                {live && (
                  <button
                    type="button"
                    disabled={liveLoading}
                    onClick={() => {
                      const nextSide =
                        liveTurns.filter((t) => t.side !== 'user').length % 2 === 0 ? 'left' : 'right';
                      runLiveDebateTurn(nextSide, liveTurns);
                    }}
                    className="shrink-0 rounded-lg border border-[var(--accent-terracotta)]/50 bg-[var(--bg-surface)] px-2.5 py-1 font-semibold text-[var(--accent-terracotta)] hover:border-[var(--accent-terracotta)] disabled:opacity-45"
                  >
                    重试本轮
                  </button>
                )}
              </div>
            )}

            {liveTurns.length > 0 && (
              <div className="space-y-3 border-t border-[var(--border-color)] pt-4">
                {liveTurns.map((t, i) => (
                  <div
                    key={i}
                    className={`flex ${t.side === 'left' ? 'justify-start' : t.side === 'right' ? 'justify-end' : 'justify-center'}`}
                  >
                    <div
                      className="max-w-2xl whitespace-pre-wrap break-words rounded-2xl border p-4 text-sm leading-relaxed"
                      style={{
                        backgroundColor:
                          t.side === 'user'
                            ? 'color-mix(in srgb, var(--accent-gold) 12%, var(--bg-surface))'
                            : t.side === 'left'
                              ? 'color-mix(in srgb, var(--accent-ultramarine) 8%, var(--bg-surface))'
                              : 'color-mix(in srgb, var(--accent-terracotta) 8%, var(--bg-surface))',
                        borderColor: 'var(--border-color)',
                      }}
                    >
                      <div className="mb-1 text-xs font-bold text-[var(--text-primary)]">{t.speakerName}</div>
                      <RichPhilosophyText text={t.text} />
                    </div>
                  </div>
                ))}

                <form onSubmit={handleAudienceInterject} className="flex gap-2 pt-2">
                  <input
                    value={audienceInput}
                    onChange={(e) => setAudienceInput(e.target.value)}
                    placeholder="作为现场观众插话追问一句…"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={liveLoading || !audienceInput.trim()}
                    className="rounded-xl bg-[var(--accent-gold)] px-4 py-2 text-xs font-semibold text-white disabled:opacity-45"
                  >
                    插话
                  </button>
                </form>
              </div>
            )}
          </section>
        </div>
      )}

      {tab === 'tutor' && tutorPhil && (
        <section className="card-editorial overflow-hidden rounded-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-color)] bg-[var(--bg-subtle)]/50 px-5 py-4">
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={tutorId}
                onChange={(e) => {
                  setTutorId(e.target.value);
                  setTutorMsgs([]);
                  setTutorErr(null);
                }}
                className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-2 text-sm font-bold text-[var(--text-primary)] focus:outline-none"
                aria-label="选择对话哲学家"
              >
                {ERAS.map((era) => (
                  <optgroup key={era.id} label={`${era.roman}. ${era.title}`}>
                    {era.philosopherIds.map((pid) => (
                      <option key={pid} value={pid}>
                        {PHILOSOPHER_MAP[pid]?.name}（{PHILOSOPHER_MAP[pid]?.years}）
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>

              <div className="flex gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => setTutorStyle('socratic')}
                  className="rounded-lg border px-3 py-1.5 font-medium transition"
                  style={{
                    backgroundColor: tutorStyle === 'socratic' ? 'var(--accent-gold)' : 'var(--bg-surface)',
                    borderColor: tutorStyle === 'socratic' ? 'var(--accent-gold)' : 'var(--border-color)',
                    color: tutorStyle === 'socratic' ? '#fff' : 'var(--text-secondary)',
                  }}
                >
                  产婆术反问
                </button>
                <button
                  type="button"
                  onClick={() => setTutorStyle('direct')}
                  className="rounded-lg border px-3 py-1.5 font-medium transition"
                  style={{
                    backgroundColor: tutorStyle === 'direct' ? 'var(--accent-ultramarine)' : 'var(--bg-surface)',
                    borderColor: tutorStyle === 'direct' ? 'var(--accent-ultramarine)' : 'var(--border-color)',
                    color: tutorStyle === 'direct' ? '#fff' : 'var(--text-secondary)',
                  }}
                >
                  直白精讲
                </button>
              </div>
            </div>

            <span className="text-[11px] text-[var(--text-muted)]">
              {live ? `已连接 ${config.model}` : '离线演示模式（配置 Key 解锁无限实时问答）'}
            </span>
          </div>

          <div className="min-h-[340px] max-h-[50vh] overflow-y-auto p-5 space-y-4">
            {tutorMsgs.length === 0 && (
              <div className="space-y-4">
                <div className="subtle-surface rounded-2xl p-4 text-sm text-[var(--text-secondary)]">
                  <p className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                    {tutorPhil.name}：“{tutorPhil.oneLineQuestion}”
                  </p>
                  <p className="mt-1.5 text-xs">点击下方破冰提问，或直接输入你自己的困惑与反驳。</p>
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  {getStarterQuestions(tutorPhil).map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendTutor(q)}
                      className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3 text-left text-xs leading-relaxed text-[var(--text-primary)] transition hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                    >
                      “{q}”
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tutorMsgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className="max-w-[82%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed"
                  style={
                    m.role === 'user'
                      ? { backgroundColor: 'var(--accent-ultramarine)', color: '#fff' }
                      : {
                          backgroundColor: 'var(--bg-subtle)',
                          border: '1px solid var(--border-color)',
                          color: 'var(--text-primary)',
                        }
                  }
                >
                  {m.role === 'assistant' ? <RichPhilosophyText text={m.content} /> : m.content}
                </div>
              </div>
            ))}

            {tutorLoading && (
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--accent-gold)]" />
                {tutorPhil.name} 正在思考…
              </div>
            )}

            {tutorErr && (
              <div className="rounded-xl border border-[var(--accent-terracotta)]/40 bg-[color-mix(in_srgb,var(--accent-terracotta)_10%,var(--bg-surface))] p-3 text-xs text-[var(--accent-terracotta)]">
                {tutorErr}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendTutor(tutorInput);
            }}
            className="flex gap-2 border-t border-[var(--border-color)] bg-[var(--bg-page)] p-4"
          >
            <input
              value={tutorInput}
              onChange={(e) => setTutorInput(e.target.value)}
              placeholder={`向 ${tutorPhil.name} 发问…`}
              className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={tutorLoading || !tutorInput.trim()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-ultramarine)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-45"
            >
              <Send className="h-4 w-4" /> 发送
            </button>
          </form>
        </section>
      )}

      <AiSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onConfigChange={(cfg) => setConfig(cfg)}
      />
    </div>
  );
};
