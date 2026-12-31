import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Loader2, Sparkles } from 'lucide-react';
import { CONTEMPORARY_DILEMMAS, type ContemporaryLens } from '../../data/v5StudioData';
import { PHILOSOPHER_MAP } from '../../data/philosophers';
import { callChatCompletion, isAiConfigured, loadAiConfig, type AiConfig } from '../../services/aiClient';
import { parseLlmJsonObject } from '../../services/readingGenerator';
import { RichPhilosophyText } from '../reading/RichPhilosophyText';
import { AiSettingsModal } from '../agora/AiSettingsModal';

export const ContemporaryLensLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState(CONTEMPORARY_DILEMMAS[0].id);
  const [stanceId, setStanceId] = useState<string | null>(null);
  const [customPremise, setCustomPremise] = useState('');
  const [revealed, setRevealed] = useState(false);

  const [customTopic, setCustomTopic] = useState('');
  const [aiLenses, setAiLenses] = useState<ContemporaryLens[] | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiConfig, setAiConfig] = useState<AiConfig>(() => loadAiConfig());
  const [settingsOpen, setSettingsOpen] = useState(false);

  const dilemma = CONTEMPORARY_DILEMMAS.find((d) => d.id === selectedId) ?? CONTEMPORARY_DILEMMAS[0];

  useEffect(() => {
    setStanceId(null);
    setRevealed(false);
    setCustomPremise('');
  }, [dilemma.id]);

  const handleAnalyzeCustom = async () => {
    if (!customTopic.trim()) {
      setAiError('请先输入一个想拆解的当代现实困境。');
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
              '你是西方哲学史跨时空主持人。针对用户的当代议题，请召唤 4 位立场截然不同的哲学家（优先从 kant/mill/rawls/nietzsche/foucault/arendt/sartre/marx/chalmers/aristotle/epictetus 中选择）进行精炼拆解。只输出合法 JSON：\n{"lenses":[{"thinkerId":"kant","thinkerName":"康德","school":"义务论","verdict":"15字内裁决","argument":"60字内论证","blindSpot":"40字内盲区"}]}',
          },
          { role: 'user', content: `当代议题：${customTopic.trim()}` },
        ],
        { autoContinue: false, jsonMode: true },
      );
      const parsed = parseLlmJsonObject(raw);
      const list = Array.isArray(parsed.lenses) ? parsed.lenses : [];
      if (list.length === 0) throw new Error('模型未返回有效透镜数组，请重试。');
      setAiLenses(
        list.slice(0, 4).map((item) => {
          const obj = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
          return {
            thinkerId: String(obj.thinkerId ?? 'kant'),
            thinkerName: String(obj.thinkerName ?? '哲学家'),
            school: String(obj.school ?? '哲学传统'),
            verdict: String(obj.verdict ?? ''),
            argument: String(obj.argument ?? ''),
            blindSpot: String(obj.blindSpot ?? ''),
          };
        }),
      );
    } catch (err) {
      setAiError(err instanceof Error ? err.message : '生成哲学透镜失败。');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card-editorial space-y-5 rounded-3xl p-6 sm:p-7">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-ultramarine)]">
            <Compass className="h-3.5 w-3.5" /> 当代议题「哲学透镜」实验室
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            先站队、写下自己的直觉前提，再一键展开 4 位大师截然不同的透视角度与各自盲区。
          </p>
        </div>

        {/* Dilemma selector */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {CONTEMPORARY_DILEMMAS.map((item) => {
            const active = item.id === dilemma.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`rounded-2xl border p-3.5 text-left transition ${
                  active
                    ? 'border-[var(--accent-ultramarine)] bg-[color-mix(in_srgb,var(--accent-ultramarine)_10%,var(--bg-surface))]'
                    : 'border-[var(--border-color)] bg-[var(--bg-page)]/70 hover:border-[var(--border-strong)]'
                }`}
              >
                <span className="rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
                  {item.category}
                </span>
                <div className="font-serif-editorial mt-2 text-sm font-bold text-[var(--text-primary)]">
                  {item.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Scenario & Stance selection */}
        <div className="subtle-surface space-y-4 rounded-2xl p-5">
          <h3 className="font-serif-editorial text-xl font-bold text-[var(--text-primary)]">
            {dilemma.title}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{dilemma.scenario}</p>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {dilemma.stances.map((st) => {
              const active = stanceId === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setStanceId(st.id);
                    setRevealed(true);
                  }}
                  className={`rounded-xl border p-3 text-left text-xs transition ${
                    active
                      ? 'border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))]'
                      : 'border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)]'
                  }`}
                >
                  <div className="font-semibold text-[var(--text-primary)]">{st.label}</div>
                  <p className="mt-1 text-[var(--text-muted)]">{st.summary}</p>
                </button>
              );
            })}
          </div>

          <input
            value={customPremise}
            onChange={(e) => setCustomPremise(e.target.value)}
            placeholder="可选：写一句你支持该立场的核心前提或例外条件…"
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
          />

          {!revealed && (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-ultramarine)] px-4 py-2 text-xs font-semibold text-white hover:opacity-92"
            >
              直接展开 4 位哲学家透镜
            </button>
          )}
        </div>

        {/* Lenses */}
        {revealed && (
          <div className="animate-fade-up grid gap-3 sm:grid-cols-2">
            {dilemma.lenses.map((lens) => {
              const hasThinker = Boolean(PHILOSOPHER_MAP[lens.thinkerId]);
              return (
                <div
                  key={`${dilemma.id}-${lens.thinkerId}`}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 text-xs"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
                        {lens.thinkerName}
                      </span>
                      <span className="rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]">
                        {lens.school}
                      </span>
                    </div>
                    <div className="font-semibold text-[var(--accent-gold)]">
                      判断：{lens.verdict}
                    </div>
                    <p className="leading-relaxed text-[var(--text-secondary)]">
                      <RichPhilosophyText text={lens.argument} />
                    </p>
                    <p className="rounded-lg bg-[var(--bg-page)]/85 px-2.5 py-2 text-[11px] text-[var(--text-muted)]">
                      <strong className="text-[var(--accent-terracotta)]">盲区提醒：</strong>
                      {lens.blindSpot}
                    </p>
                  </div>
                  {hasThinker && (
                    <Link
                      to={`/philosopher/${lens.thinkerId}`}
                      className="mt-3 inline-flex items-center gap-1 font-semibold text-[var(--accent-ultramarine)] hover:underline"
                    >
                      精读{lens.thinkerName}档案 <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Optional BYOK Custom Dilemma Dissector */}
      <div className="card-editorial space-y-3 rounded-3xl p-6 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-serif-editorial text-base font-bold text-[var(--text-primary)]">
            自定义现实议题拆解（可选 BYOK AI）
          </div>
          <span className="text-[var(--text-muted)]">
            {isAiConfigured(aiConfig) ? `已连 ${aiConfig.model}` : '需配置自有 API Key'}
          </span>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            placeholder="例如：该不该禁止学生在课堂使用 AI 写作业？"
            className="flex-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3.5 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
          />
          <button
            type="button"
            disabled={aiLoading}
            onClick={() => void handleAnalyzeCustom()}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-gold)] px-4 py-2 font-semibold text-white hover:opacity-92 disabled:opacity-50"
          >
            {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
            召唤四位哲学家
          </button>
        </div>
        {aiError && <p className="text-[var(--accent-terracotta)]">{aiError}</p>}
        {aiLenses && (
          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            {aiLenses.map((lens, idx) => (
              <div key={`${lens.thinkerId}-${idx}`} className="rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)]/75 p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-serif-editorial text-sm font-bold text-[var(--text-primary)]">{lens.thinkerName}</span>
                  <span className="text-[10px] text-[var(--text-muted)]">{lens.school}</span>
                </div>
                <div className="font-semibold text-[var(--accent-gold)]">{lens.verdict}</div>
                <p className="leading-relaxed text-[var(--text-secondary)]">{lens.argument}</p>
                <p className="text-[11px] text-[var(--text-muted)]">盲区：{lens.blindSpot}</p>
              </div>
            ))}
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
