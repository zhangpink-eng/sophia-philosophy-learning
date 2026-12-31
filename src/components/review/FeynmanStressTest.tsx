import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Loader2,
  MessageSquareWarning,
  Settings2,
  Sparkles,
} from 'lucide-react';
import { FEYNMAN_PROMPTS } from '../../data/v5StudioData';
import { callChatCompletion, isAiConfigured, loadAiConfig, type AiConfig } from '../../services/aiClient';
import { parseLlmJsonObject } from '../../services/readingGenerator';
import { AiSettingsModal } from '../agora/AiSettingsModal';

const DRAFTS_KEY = 'sophia_feynman_drafts_v1';

interface AiReviewResult {
  score: number;
  verdict: string;
  praise: string;
  hiddenPremise: string;
  logicalLeap: string;
  counterexample: string;
  followUpQuestion: string;
}

function loadDrafts(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(DRAFTS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export const FeynmanStressTest: React.FC = () => {
  const [selectedId, setSelectedId] = useState(FEYNMAN_PROMPTS[0].id);
  const [drafts, setDrafts] = useState<Record<string, string>>(() => loadDrafts());
  const [offlineChecked, setOfflineChecked] = useState(false);

  const [aiConfig, setAiConfig] = useState<AiConfig>(() => loadAiConfig());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<AiReviewResult | null>(null);

  const prompt = FEYNMAN_PROMPTS.find((p) => p.id === selectedId) ?? FEYNMAN_PROMPTS[0];
  const draft = drafts[prompt.id] ?? '';

  useEffect(() => {
    setOfflineChecked(false);
    setAiResult(null);
    setAiError(null);
  }, [prompt.id]);

  const updateDraft = (text: string) => {
    setDrafts((prev) => {
      const next = { ...prev, [prompt.id]: text };
      try {
        window.localStorage.setItem(DRAFTS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const conceptEval = prompt.keyConcepts.map((c) => ({
    concept: c,
    hit: c.keywords.some((kw) => draft.includes(kw)),
  }));
  const hitCount = conceptEval.filter((e) => e.hit).length;
  const offlineScore = Math.round((hitCount / Math.max(1, prompt.keyConcepts.length)) * 100);

  const handleOfflineCheck = () => {
    setOfflineChecked(true);
  };

  const handleAiReview = async () => {
    if (draft.trim().length < 15) {
      setAiError('请先写下至少 15 字的费曼自述再发起 AI 压力测试。');
      return;
    }
    if (!isAiConfigured(aiConfig)) {
      setSettingsOpen(true);
      return;
    }
    setAiLoading(true);
    setAiError(null);
    try {
      const raw = await callChatCompletion(
        aiConfig,
        [
          {
            role: 'system',
            content:
              '你是一位犀利但善意的苏格拉底式哲学审稿人。请审查学习者的费曼复述，精准挑出隐含前提、逻辑跳跃与一个经典反例。只输出合法 JSON 对象，字段简洁：\n{"score":80,"verdict":"1句话总评","praise":"讲得最准的地方(40字内)","hiddenPremise":"未明说的隐含前提(50字内)","logicalLeap":"跳跃或含糊处(50字内)","counterexample":"具体反例压力测试(70字内)","followUpQuestion":"留给对方的1句追问"}',
          },
          {
            role: 'user',
            content: `题目：${prompt.title}\n要求：${prompt.prompt}\n核心概念：${prompt.keyConcepts.map((c) => c.term).join('、')}\n\n学习者的复述：\n${draft.slice(0, 1800)}`,
          },
        ],
        { autoContinue: false, jsonMode: true },
      );
      const parsed = parseLlmJsonObject(raw);
      setAiResult({
        score: typeof parsed.score === 'number' ? Math.max(0, Math.min(100, Math.round(parsed.score))) : offlineScore,
        verdict: String(parsed.verdict ?? '已抓到主干，可再补足关键论证链条。'),
        praise: String(parsed.praise ?? '表述清晰，能尝试用日常语言解释抽象概念。'),
        hiddenPremise: String(parsed.hiddenPremise ?? '建议检视你表述中默认成立的背景假设。'),
        logicalLeap: String(parsed.logicalLeap ?? '可进一步展开从前提到结论的中间推论。'),
        counterexample: String(parsed.counterexample ?? prompt.classicCounterexample),
        followUpQuestion: String(parsed.followUpQuestion ?? '面对上述反例，你会如何微调刚才的论点？'),
      });
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'AI 审稿失败，可先使用离线自检。');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card-editorial space-y-5 rounded-3xl p-6 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-plum)]">
              <MessageSquareWarning className="h-3.5 w-3.5" /> 费曼自述 + 苏格拉底压力测试
            </div>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              能讲给外行听懂才算真懂。先离线按概念清单自检，也可用 BYOK AI 召唤审稿人专门挑刺与抛反例。
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--bg-page)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)]"
          >
            <Settings2 className="h-3 w-3" /> {isAiConfigured(aiConfig) ? `已连 ${aiConfig.model}` : '配置 AI'}
          </button>
        </div>

        {/* Prompt Picker */}
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {FEYNMAN_PROMPTS.map((item) => {
            const active = item.id === prompt.id;
            const hasDraft = Boolean((drafts[item.id] ?? '').trim());
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`rounded-xl border p-3 text-left text-xs transition ${
                  active
                    ? 'border-[var(--accent-plum)] bg-[color-mix(in_srgb,var(--accent-plum)_11%,var(--bg-surface))] font-semibold text-[var(--text-primary)]'
                    : 'border-[var(--border-color)] bg-[var(--bg-page)]/70 text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="truncate">{item.title.split('：')[0]}</span>
                  {hasDraft && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-sage)]" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Prompt */}
        <div className="subtle-surface space-y-2 rounded-2xl p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
              {prompt.title}
            </h3>
            <div className="flex gap-2 text-xs">
              <Link
                to={`/philosopher/${prompt.philosopherId}`}
                className="text-[var(--accent-gold)] hover:underline"
              >
                回顾哲学家 →
              </Link>
              {prompt.readingId && (
                <Link
                  to={`/reader/${prompt.readingId}`}
                  className="text-[var(--accent-ultramarine)] hover:underline"
                >
                  回读原典 →
                </Link>
              )}
            </div>
          </div>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{prompt.prompt}</p>
        </div>

        {/* Textarea */}
        <div className="space-y-3">
          <textarea
            value={draft}
            onChange={(e) => updateDraft(e.target.value)}
            rows={5}
            placeholder="用你自己的话写 3–5 句解释（自动保存在本地浏览器）…"
            className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4 text-sm leading-relaxed text-[var(--text-primary)] focus:border-[var(--accent-plum)] focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[var(--text-muted)]">已写 {draft.trim().length} 字</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleOfflineCheck}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-sage)]/50 bg-[color-mix(in_srgb,var(--accent-sage)_10%,var(--bg-surface))] px-4 py-2 text-xs font-semibold text-[var(--accent-sage)] transition hover:border-[var(--accent-sage)]"
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> 离线概念自检 + 抛反例
              </button>
              <button
                type="button"
                disabled={aiLoading}
                onClick={() => void handleAiReview()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-plum)] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-92 disabled:opacity-50"
              >
                {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                {aiLoading ? '审稿人正在挑刺…' : isAiConfigured(aiConfig) ? 'AI 审稿人压力测试' : '配置 Key 并 AI 审稿'}
              </button>
            </div>
          </div>
        </div>

        {aiError && (
          <div className="rounded-xl border border-[var(--accent-terracotta)]/40 bg-[color-mix(in_srgb,var(--accent-terracotta)_9%,var(--bg-surface))] p-3 text-xs text-[var(--accent-terracotta)]">
            {aiError}
          </div>
        )}

        {/* Offline Rubric Result */}
        {offlineChecked && (
          <div className="animate-fade-up space-y-3 rounded-2xl border border-[var(--accent-sage)]/40 bg-[color-mix(in_srgb,var(--accent-sage)_7%,var(--bg-surface))] p-5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-[var(--accent-sage)]">
                离线概念覆盖度：{hitCount} / {prompt.keyConcepts.length}（{offlineScore}%）
              </span>
              <span className="text-[var(--text-muted)]">仅作关键词参考，核心在于自己是否讲通因果</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {conceptEval.map(({ concept, hit }) => (
                <div
                  key={concept.term}
                  className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3"
                >
                  <div className="flex items-center gap-1.5 font-semibold" style={{ color: hit ? 'var(--accent-sage)' : 'var(--accent-gold)' }}>
                    {hit ? <CheckCircle2 className="h-3.5 w-3.5" /> : <HelpCircle className="h-3.5 w-3.5" />}
                    {concept.term}
                  </div>
                  <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">{concept.hint}</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-[var(--accent-terracotta)]/35 bg-[var(--bg-surface)] p-3.5 leading-relaxed text-[var(--text-primary)]">
              <strong className="text-[var(--accent-terracotta)]">⚔ 经典反例拷问：</strong>
              {prompt.classicCounterexample}
            </div>
          </div>
        )}

        {/* AI Reviewer Result */}
        {aiResult && (
          <div className="animate-fade-up space-y-3 rounded-2xl border border-[var(--accent-plum)]/45 bg-[color-mix(in_srgb,var(--accent-plum)_7%,var(--bg-surface))] p-5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
                审稿评分：{aiResult.score} / 100
              </div>
              <span className="rounded-full bg-[var(--accent-plum)] px-3 py-0.5 font-semibold text-white">
                {aiResult.verdict}
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl bg-[var(--bg-surface)] p-3">
                <div className="font-semibold text-[var(--accent-sage)]">讲得最准</div>
                <p className="mt-1 text-[var(--text-secondary)]">{aiResult.praise}</p>
              </div>
              <div className="rounded-xl bg-[var(--bg-surface)] p-3">
                <div className="font-semibold text-[var(--accent-gold)]">隐含前提</div>
                <p className="mt-1 text-[var(--text-secondary)]">{aiResult.hiddenPremise}</p>
              </div>
              <div className="rounded-xl bg-[var(--bg-surface)] p-3">
                <div className="font-semibold text-[var(--accent-terracotta)]">逻辑跳跃</div>
                <p className="mt-1 text-[var(--text-secondary)]">{aiResult.logicalLeap}</p>
              </div>
              <div className="rounded-xl bg-[var(--bg-surface)] p-3">
                <div className="font-semibold text-[var(--accent-ultramarine)]">反例压力</div>
                <p className="mt-1 text-[var(--text-secondary)]">{aiResult.counterexample}</p>
              </div>
            </div>
            <div className="rounded-xl border border-[var(--accent-plum)]/30 bg-[var(--bg-surface)] p-3 font-medium text-[var(--text-primary)]">
              苏格拉底追问：{aiResult.followUpQuestion}
              <Link to="/agora" className="ml-2 inline-flex items-center gap-0.5 text-[var(--accent-plum)] hover:underline">
                去雅典广场辩论 <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        )}
      </div>

      <AiSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onConfigChange={(cfg) => setAiConfig(cfg)}
      />
    </div>
  );
};
