import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Settings2,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  ARGUMENT_SANDBOX_CASES,
  evaluateSandboxState,
  type SandboxNodeStatus,
} from '../../data/argumentSandbox';
import { callChatCompletion, isAiConfigured, loadAiConfig, type AiConfig } from '../../services/aiClient';
import { parseLlmJsonObject } from '../../services/readingGenerator';
import { AiSettingsModal } from '../agora/AiSettingsModal';

interface AiJudgeResult {
  validityCheck: string;
  premiseCheck: string;
  minimalCountermodel: string;
  verdict: string;
  nextChallenge: string;
}

const NODE_W = 166;
const NODE_H = 74;

const KIND_LABEL: Record<string, string> = {
  premise: '明示前提',
  assumption: '隐含假设',
  inference: '推理桥接',
  conclusion: '核心结论',
};

function nodePalette(status: SandboxNodeStatus) {
  switch (status) {
    case 'attacked':
      return {
        stroke: 'var(--accent-terracotta)',
        fill: 'color-mix(in srgb, var(--accent-terracotta) 16%, var(--bg-surface))',
        badge: '已反驳',
        badgeBg: 'var(--accent-terracotta)',
        badgeColor: '#fff',
      };
    case 'collapsed':
      return {
        stroke: 'var(--accent-terracotta)',
        fill: 'color-mix(in srgb, var(--accent-terracotta) 8%, var(--bg-page))',
        badge: '已失效',
        badgeBg: 'color-mix(in srgb, var(--accent-terracotta) 20%, transparent)',
        badgeColor: 'var(--accent-terracotta)',
      };
    case 'patched':
      return {
        stroke: 'var(--accent-ultramarine)',
        fill: 'color-mix(in srgb, var(--accent-ultramarine) 15%, var(--bg-surface))',
        badge: '补丁生效',
        badgeBg: 'var(--accent-ultramarine)',
        badgeColor: '#fff',
      };
    default:
      return {
        stroke: 'var(--accent-sage)',
        fill: 'var(--bg-surface)',
        badge: '成立',
        badgeBg: 'color-mix(in srgb, var(--accent-sage) 16%, transparent)',
        badgeColor: 'var(--accent-sage)',
      };
  }
}

export const ArgumentSandbox: React.FC = () => {
  const [caseId, setCaseId] = useState(ARGUMENT_SANDBOX_CASES[0].id);
  const [attackedIds, setAttackedIds] = useState<string[]>([]);
  const [activePatchIds, setActivePatchIds] = useState<string[]>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(ARGUMENT_SANDBOX_CASES[0].nodes[1].id);

  const [refutation, setRefutation] = useState('');
  const [offlineShown, setOfflineShown] = useState(false);
  const [aiConfig, setAiConfig] = useState<AiConfig>(() => loadAiConfig());
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiJudge, setAiJudge] = useState<AiJudgeResult | null>(null);

  const argCase = ARGUMENT_SANDBOX_CASES.find((c) => c.id === caseId) ?? ARGUMENT_SANDBOX_CASES[0];

  const statusMap = useMemo(
    () => evaluateSandboxState(argCase, new Set(attackedIds), new Set(activePatchIds)),
    [argCase, attackedIds, activePatchIds],
  );

  const selectedNode = argCase.nodes.find((n) => n.id === selectedNodeId) ?? argCase.nodes[0];
  const conclusionNode = argCase.nodes.find((n) => n.kind === 'conclusion') ?? argCase.nodes[argCase.nodes.length - 1];
  const conclusionStatus = statusMap.get(conclusionNode.id) ?? 'valid';
  const hasAnyPatch = activePatchIds.length > 0;

  const switchCase = (id: string) => {
    const next = ARGUMENT_SANDBOX_CASES.find((c) => c.id === id) ?? ARGUMENT_SANDBOX_CASES[0];
    setCaseId(next.id);
    setAttackedIds([]);
    setActivePatchIds([]);
    const defaultNode = next.nodes.find((n) => n.kind === 'assumption') ?? next.nodes[0];
    setSelectedNodeId(defaultNode.id);
    setOfflineShown(false);
    setAiJudge(null);
    setAiError(null);
    setRefutation('');
  };

  const toggleAttack = (nodeId: string) => {
    setAttackedIds((prev) =>
      prev.includes(nodeId) ? prev.filter((x) => x !== nodeId) : [...prev, nodeId],
    );
    // If attacking a node that currently has a patch, let the attack take effect cleanly by toggling off its patch
    setActivePatchIds((prev) =>
      prev.filter((pid) => {
        const patch = argCase.patches.find((p) => p.id === pid);
        return patch?.targetNodeId !== nodeId;
      }),
    );
  };

  const togglePatch = (patchId: string) => {
    setActivePatchIds((prev) =>
      prev.includes(patchId) ? prev.filter((x) => x !== patchId) : [...prev, patchId],
    );
    const patch = argCase.patches.find((p) => p.id === patchId);
    if (patch) setSelectedNodeId(patch.targetNodeId);
  };

  const resetAll = () => {
    setAttackedIds([]);
    setActivePatchIds([]);
    setOfflineShown(false);
    setAiJudge(null);
    setAiError(null);
  };

  const handleAiJudge = async () => {
    if (refutation.trim().length < 10) {
      setAiError('请先写下至少 10 字的反驳、反例或辩护观点。');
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
              '你是一位严谨的分析哲学逻辑裁判。请评估学习者针对经典哲学论证提交的反驳或辩护，明确区分“推理无效”与“前提存疑”，并构造一个精炼的最小反例世界。严格只输出合法 JSON 对象：\n{"validityCheck":"形式推理是否有效(50字内)","premiseCheck":"击中了哪条前提或漏了什么假设(50字内)","minimalCountermodel":"最小反例世界描述(70字内)","verdict":"15字内裁决","nextChallenge":"1句进一步追问"}',
          },
          {
            role: 'user',
            content: `经典论证：${argCase.title}（${argCase.thinkerName}）\n核心问题：${argCase.coreQuestion}\n节点：\n${argCase.nodes.map((n) => `- ${n.label}: ${n.summary}`).join('\n')}\n\n学习者的反驳/辩护：\n${refutation.slice(0, 1500)}`,
          },
        ],
        { autoContinue: false, jsonMode: true },
      );
      const parsed = parseLlmJsonObject(raw);
      setAiJudge({
        validityCheck: String(parsed.validityCheck ?? '已检验前提与结论之间的演绎衔接。'),
        premiseCheck: String(parsed.premiseCheck ?? '请重点核查隐含假设是否成立。'),
        minimalCountermodel: String(parsed.minimalCountermodel ?? argCase.minimalCounterexampleHint),
        verdict: String(parsed.verdict ?? '切入点颇具思辨价值'),
        nextChallenge: String(parsed.nextChallenge ?? '若对方退一步弱化前提，你的反例还成立吗？'),
      });
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'AI 逻辑裁判暂不可用，可先使用离线反例提示。');
    } finally {
      setAiLoading(false);
    }
  };

  const nodeMap = useMemo(() => new Map(argCase.nodes.map((n) => [n.id, n])), [argCase.nodes]);
  const selectedStatus = statusMap.get(selectedNode.id) ?? 'valid';
  const selectedPatch = argCase.patches.find(
    (p) => p.targetNodeId === selectedNode.id && activePatchIds.includes(p.id),
  );

  return (
    <div className="space-y-6">
      {/* Selector Grid */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {ARGUMENT_SANDBOX_CASES.map((item) => {
          const active = item.id === argCase.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => switchCase(item.id)}
              className={`rounded-2xl border p-3.5 text-left transition ${
                active
                  ? 'border-[var(--accent-gold)] bg-[color-mix(in_srgb,var(--accent-gold)_12%,var(--bg-surface))] shadow-xs'
                  : 'border-[var(--border-color)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[10px]">
                <span className="font-semibold text-[var(--accent-gold)]">{item.thinkerName}</span>
                <span className="rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[var(--text-muted)]">
                  {item.difficulty}
                </span>
              </div>
              <div className="font-serif-editorial mt-1.5 text-sm font-bold text-[var(--text-primary)]">
                {item.title}
              </div>
              <div className="mt-1 truncate text-[10px] text-[var(--text-muted)]">{item.eraLabel}</div>
            </button>
          );
        })}
      </div>

      {/* Main Sandbox Card */}
      <div className="card-editorial space-y-5 rounded-3xl p-5 sm:p-7">
        {/* Header + Live Status Banner */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-color)] pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-[color-mix(in_srgb,var(--accent-terracotta)_14%,transparent)] px-2.5 py-0.5 font-semibold text-[var(--accent-terracotta)]">
                论证拆弹沙盒
              </span>
              <span className="text-[var(--text-muted)]">{argCase.work}</span>
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold text-[var(--text-primary)]">
              {argCase.title}
            </h2>
            <p className="text-xs text-[var(--text-secondary)] sm:text-sm">{argCase.coreQuestion}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
              style={
                conclusionStatus === 'collapsed' || conclusionStatus === 'attacked'
                  ? {
                      borderColor: 'var(--accent-terracotta)',
                      backgroundColor: 'color-mix(in srgb, var(--accent-terracotta) 12%, var(--bg-surface))',
                      color: 'var(--accent-terracotta)',
                    }
                  : hasAnyPatch
                    ? {
                        borderColor: 'var(--accent-ultramarine)',
                        backgroundColor: 'color-mix(in srgb, var(--accent-ultramarine) 12%, var(--bg-surface))',
                        color: 'var(--accent-ultramarine)',
                      }
                    : {
                        borderColor: 'var(--accent-sage)',
                        backgroundColor: 'color-mix(in srgb, var(--accent-sage) 12%, var(--bg-surface))',
                        color: 'var(--accent-sage)',
                      }
              }
            >
              {conclusionStatus === 'collapsed' || conclusionStatus === 'attacked' ? (
                <>
                  <AlertTriangle className="h-3.5 w-3.5" /> 结论已崩塌
                </>
              ) : hasAnyPatch ? (
                <>
                  <Wrench className="h-3.5 w-3.5" /> 已由后世补丁重构
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" /> 论证当前成立
                </>
              )}
            </span>

            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> 重置
            </button>
          </div>
        </div>

        {/* SVG Logic Dependency Graph */}
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)]/75 p-2">
          <svg
            viewBox="0 0 760 340"
            className="h-auto w-full min-w-[640px]"
            aria-label={`${argCase.title} 逻辑依赖图`}
          >
            <defs>
              <marker id="sb-arrow-ok" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-sage)" />
              </marker>
              <marker id="sb-arrow-bad" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-terracotta)" />
              </marker>
              <marker id="sb-arrow-patch" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-ultramarine)" />
              </marker>
            </defs>

            {/* Edges */}
            {argCase.nodes.flatMap((node) =>
              (node.requires ?? []).map((reqId) => {
                const up = nodeMap.get(reqId);
                if (!up) return null;
                const upStatus = statusMap.get(reqId) ?? 'valid';
                const broken = upStatus === 'attacked' || upStatus === 'collapsed';
                const patched = upStatus === 'patched';
                const x1 = up.x + NODE_W / 2;
                const y1 = up.y;
                const x2 = node.x - NODE_W / 2 - 2;
                const y2 = node.y;
                const cx = (x1 + x2) / 2;
                return (
                  <path
                    key={`${reqId}->${node.id}`}
                    d={`M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke={
                      broken
                        ? 'var(--accent-terracotta)'
                        : patched
                          ? 'var(--accent-ultramarine)'
                          : 'var(--accent-sage)'
                    }
                    strokeWidth={broken ? 2.2 : patched ? 2.5 : 2}
                    strokeDasharray={broken ? '6 5' : undefined}
                    markerEnd={`url(#${broken ? 'sb-arrow-bad' : patched ? 'sb-arrow-patch' : 'sb-arrow-ok'})`}
                    opacity={broken ? 0.72 : 0.9}
                  />
                );
              }),
            )}

            {/* Nodes */}
            {argCase.nodes.map((node) => {
              const st = statusMap.get(node.id) ?? 'valid';
              const pal = nodePalette(st);
              const isSel = node.id === selectedNode.id;
              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  className="cursor-pointer"
                  onClick={() => setSelectedNodeId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedNodeId(node.id);
                    }
                  }}
                >
                  {isSel && (
                    <rect
                      x={node.x - NODE_W / 2 - 5}
                      y={node.y - NODE_H / 2 - 5}
                      width={NODE_W + 10}
                      height={NODE_H + 10}
                      rx={18}
                      fill="none"
                      stroke="var(--accent-gold)"
                      strokeWidth={2}
                      opacity={0.7}
                    />
                  )}
                  <rect
                    x={node.x - NODE_W / 2}
                    y={node.y - NODE_H / 2}
                    width={NODE_W}
                    height={NODE_H}
                    rx={14}
                    fill={pal.fill}
                    stroke={pal.stroke}
                    strokeWidth={st === 'collapsed' ? 1.5 : 2}
                    strokeDasharray={st === 'collapsed' ? '5 4' : undefined}
                  />
                  <text
                    x={node.x - NODE_W / 2 + 12}
                    y={node.y - NODE_H / 2 + 20}
                    fontSize={10}
                    fontWeight={700}
                    fill={pal.stroke}
                  >
                    {node.label}
                  </text>
                  <rect
                    x={node.x + NODE_W / 2 - 56}
                    y={node.y - NODE_H / 2 + 8}
                    width={46}
                    height={16}
                    rx={8}
                    fill={pal.badgeBg}
                  />
                  <text
                    x={node.x + NODE_W / 2 - 33}
                    y={node.y - NODE_H / 2 + 19}
                    textAnchor="middle"
                    fontSize={9}
                    fontWeight={700}
                    fill={pal.badgeColor}
                  >
                    {pal.badge}
                  </text>
                  <foreignObject
                    x={node.x - NODE_W / 2 + 10}
                    y={node.y - 6}
                    width={NODE_W - 20}
                    height={38}
                  >
                    <div
                      style={{
                        fontSize: '11px',
                        lineHeight: '1.3',
                        color: 'var(--text-primary)',
                        fontWeight: 600,
                        overflow: 'hidden',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                      }}
                    >
                      {node.summary}
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Inspector + Rescue Patches */}
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="subtle-surface space-y-3 rounded-2xl p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[var(--bg-surface)] px-2 py-0.5 font-semibold text-[var(--accent-gold)]">
                  {KIND_LABEL[selectedNode.kind]}
                </span>
                <span className="font-bold text-[var(--text-primary)]">{selectedNode.label}</span>
              </div>
              {selectedNode.attackTitle && (
                <button
                  type="button"
                  onClick={() => toggleAttack(selectedNode.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                    selectedStatus === 'attacked'
                      ? 'border border-[var(--accent-sage)] bg-[var(--bg-surface)] text-[var(--accent-sage)]'
                      : 'bg-[var(--accent-terracotta)] text-white hover:opacity-92'
                  }`}
                >
                  <ShieldAlert className="h-3.5 w-3.5" />
                  {selectedStatus === 'attacked' ? '恢复此前提' : '抽掉 / 反驳此前提'}
                </button>
              )}
            </div>

            <h3 className="font-serif-editorial text-lg font-bold text-[var(--text-primary)]">
              {selectedPatch ? selectedPatch.label : selectedNode.summary}
            </h3>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {selectedPatch ? selectedPatch.replacementText : selectedNode.detail}
            </p>

            {selectedStatus === 'attacked' && selectedNode.attackDetail && (
              <div className="rounded-xl border border-[var(--accent-terracotta)]/35 bg-[var(--bg-surface)] p-3.5 text-xs">
                <div className="font-semibold text-[var(--accent-terracotta)]">
                  {selectedNode.attackTitle} · {selectedNode.attackBy}
                </div>
                <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                  {selectedNode.attackDetail}
                </p>
              </div>
            )}

            {selectedPatch && (
              <div className="space-y-1.5 rounded-xl border border-[var(--accent-ultramarine)]/35 bg-[var(--bg-surface)] p-3.5 text-xs">
                <div className="font-semibold text-[var(--accent-ultramarine)]">
                  补丁效果 · {selectedPatch.philosopherName}
                </div>
                <p className="text-[var(--text-secondary)]">✓ {selectedPatch.restores}</p>
                <p className="text-[var(--accent-terracotta)]">⚠ 新代价：{selectedPatch.tradeoff}</p>
              </div>
            )}
          </div>

          <div className="space-y-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-ultramarine)]">
              <Wrench className="h-3.5 w-3.5" /> 注入后世哲学补丁（抢救论证）
            </div>
            <div className="space-y-2">
              {argCase.patches.map((patch) => {
                const isActive = activePatchIds.includes(patch.id);
                return (
                  <button
                    key={patch.id}
                    type="button"
                    onClick={() => togglePatch(patch.id)}
                    className={`w-full rounded-xl border p-3 text-left text-xs transition ${
                      isActive
                        ? 'border-[var(--accent-ultramarine)] bg-[color-mix(in_srgb,var(--accent-ultramarine)_11%,var(--bg-surface))]'
                        : 'border-[var(--border-color)] bg-[var(--bg-page)] hover:border-[var(--accent-ultramarine)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[var(--text-primary)]">{patch.label}</span>
                      <span className="text-[10px] font-medium text-[var(--accent-ultramarine)]">
                        {isActive ? '已注入' : '注入补丁'}
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-[var(--text-muted)]">
                      {patch.philosopherName}
                    </div>
                  </button>
                );
              })}
            </div>
            <Link
              to={`/philosopher/${argCase.thinkerId}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-gold)] hover:underline"
            >
              回到{argCase.thinkerName}完整档案 <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* Custom Refutation / Minimal Countermodel Lab */}
        <div className="space-y-3 border-t border-[var(--border-color)] pt-5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-[var(--text-primary)]">
              自写反驳 / 辩护（最小反例压力测试）
            </span>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-color)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]"
            >
              <Settings2 className="h-3 w-3" /> {isAiConfigured(aiConfig) ? `已连 ${aiConfig.model}` : '配置 AI 裁判'}
            </button>
          </div>

          <textarea
            value={refutation}
            onChange={(e) => setRefutation(e.target.value)}
            rows={3}
            placeholder="试试写下你的反例或替代前提（如：如果把上帝换成最完美海岛…）"
            className="w-full rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] p-3 leading-relaxed text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setOfflineShown(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-gold)]/50 bg-[color-mix(in_srgb,var(--accent-gold)_10%,var(--bg-surface))] px-3.5 py-2 font-semibold text-[var(--accent-gold)] hover:border-[var(--accent-gold)]"
            >
              查看经典最小反例提示（离线）
            </button>
            <button
              type="button"
              disabled={aiLoading}
              onClick={() => void handleAiJudge()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-ultramarine)] px-4 py-2 font-semibold text-white hover:opacity-92 disabled:opacity-50"
            >
              {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
              AI 逻辑裁判构造最小反例
            </button>
          </div>

          {aiError && <p className="text-[var(--accent-terracotta)]">{aiError}</p>}

          {offlineShown && (
            <div className="animate-fade-up rounded-xl border border-[var(--accent-gold)]/40 bg-[color-mix(in_srgb,var(--accent-gold)_8%,var(--bg-surface))] p-3.5 leading-relaxed text-[var(--text-primary)]">
              <strong className="text-[var(--accent-gold)]">经典最小反例：</strong>
              {argCase.minimalCounterexampleHint}
            </div>
          )}

          {aiJudge && (
            <div className="animate-fade-up space-y-2 rounded-2xl border border-[var(--accent-ultramarine)]/40 bg-[color-mix(in_srgb,var(--accent-ultramarine)_7%,var(--bg-surface))] p-4">
              <div className="font-semibold text-[var(--accent-ultramarine)]">
                裁决：{aiJudge.verdict}
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="rounded-xl bg-[var(--bg-surface)] p-2.5">
                  <div className="font-semibold text-[var(--text-primary)]">推理有效性</div>
                  <p className="mt-0.5 text-[var(--text-secondary)]">{aiJudge.validityCheck}</p>
                </div>
                <div className="rounded-xl bg-[var(--bg-surface)] p-2.5">
                  <div className="font-semibold text-[var(--text-primary)]">前提检验</div>
                  <p className="mt-0.5 text-[var(--text-secondary)]">{aiJudge.premiseCheck}</p>
                </div>
              </div>
              <div className="rounded-xl bg-[var(--bg-surface)] p-2.5">
                <strong className="text-[var(--accent-terracotta)]">最小反例世界：</strong>
                <span className="text-[var(--text-secondary)]">{aiJudge.minimalCountermodel}</span>
              </div>
              <p className="text-[var(--text-primary)]">进一步追问：{aiJudge.nextChallenge}</p>
            </div>
          )}
        </div>
      </div>

      <AiSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onConfigChange={(cfg) => setAiConfig(cfg)}
      />
    </div>
  );
};
