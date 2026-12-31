import type { Philosopher } from '../types/philosophy';

export type AiProviderId = 'openai' | 'deepseek' | 'gemini' | 'openrouter' | 'custom';

export interface AiConfig {
  providerId: AiProviderId;
  baseUrl: string;
  apiKey: string;
  model: string;
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AiProviderPreset {
  id: AiProviderId;
  label: string;
  baseUrl: string;
  defaultModel: string;
  models: string[];
  note: string;
}

export const AI_PROVIDER_PRESETS: AiProviderPreset[] = [
  {
    id: 'deepseek',
    label: 'DeepSeek',
    baseUrl: 'https://api.deepseek.com/v1',
    defaultModel: 'deepseek-chat',
    models: ['deepseek-chat', 'deepseek-flash', 'deepseek-reasoner'],
    note: '中文思辨流畅，性价比极高。',
  },
  {
    id: 'openai',
    label: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
    models: ['gpt-4o-mini', 'gpt-4.1-mini', 'gpt-4o'],
    note: '经典稳定，支持跨多语种哲学对谈。',
  },
  {
    id: 'gemini',
    label: 'Google Gemini',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    defaultModel: 'gemini-2.5-flash',
    models: ['gemini-2.5-flash', 'gemini-2.5-pro'],
    note: '使用 Gemini OpenAI 兼容接口直接接入。',
  },
  {
    id: 'openrouter',
    label: 'OpenRouter',
    baseUrl: 'https://openrouter.ai/api/v1',
    defaultModel: 'openai/gpt-4o-mini',
    models: ['openai/gpt-4o-mini', 'anthropic/claude-3.5-sonnet', 'deepseek/deepseek-chat'],
    note: '聚合多家大模型，统一 API Key 切换。',
  },
  {
    id: 'custom',
    label: '自定义兼容接口',
    baseUrl: 'https://api.example.com/v1',
    defaultModel: 'your-model-name',
    models: [],
    note: '支持任何兼容 OpenAI /chat/completions 的服务或本地 Ollama。',
  },
];

const STORAGE_KEY = 'sophia_ai_config_v1';

export function getDefaultAiConfig(): AiConfig {
  const preset = AI_PROVIDER_PRESETS[0];
  return {
    providerId: preset.id,
    baseUrl: preset.baseUrl,
    apiKey: '',
    model: preset.defaultModel,
  };
}

export function loadAiConfig(): AiConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultAiConfig();
    const parsed = JSON.parse(raw) as Partial<AiConfig>;
    return {
      providerId: parsed.providerId ?? 'deepseek',
      baseUrl: typeof parsed.baseUrl === 'string' && parsed.baseUrl ? parsed.baseUrl : AI_PROVIDER_PRESETS[0].baseUrl,
      apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : '',
      model: typeof parsed.model === 'string' && parsed.model ? parsed.model : AI_PROVIDER_PRESETS[0].defaultModel,
    };
  } catch {
    return getDefaultAiConfig();
  }
}

export function saveAiConfig(cfg: AiConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  } catch {
    // ignore storage errors
  }
}

export function clearAiConfig(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export function isAiConfigured(cfg: AiConfig): boolean {
  return Boolean(cfg.apiKey.trim() && cfg.baseUrl.trim() && cfg.model.trim());
}

export interface ChatCompletionOptions {
  signal?: AbortSignal;
  maxTokens?: number;
  autoContinue?: boolean;
  /** 开启 OpenAI/DeepSeek 兼容的 JSON 结构化输出（response_format: { type: 'json_object' }），不支持时自动 400 回退 */
  jsonMode?: boolean;
}

const DEFAULT_MAX_TOKENS = 8192;

interface CompletionResult {
  text: string;
  finishReason: string | null;
  refusal: string | null;
  hasReasoningOnly: boolean;
}

function isThinkingModel(baseUrl: string, model: string): boolean {
  const m = model.toLowerCase();
  const b = baseUrl.toLowerCase();
  return (
    /deepseek-(flash|v4|reasoner|r1)/i.test(m) ||
    /(reasoner|thinking|qwq|\br1\b)/i.test(m) ||
    /\b(o1|o3|o4)(-|$)/i.test(m) ||
    (b.includes('generativelanguage.googleapis.com') && /gemini-(2\.5|3|4)/i.test(m))
  );
}

function supportsReasoningEffort(baseUrl: string, model: string): boolean {
  const m = model.toLowerCase();
  const b = baseUrl.toLowerCase();
  return (
    /deepseek-(flash|v4)/i.test(m) ||
    /\b(o1|o3|o4)(-|$)/i.test(m) ||
    (b.includes('generativelanguage.googleapis.com') && /gemini-(2\.5|3|4)/i.test(m))
  );
}

function isStrictNoTempOrJsonFormatModel(model: string): boolean {
  const m = model.toLowerCase();
  return /deepseek-reasoner/i.test(m) || /\b(o1|o3|o4)(-|$)/i.test(m);
}

function extractMessageText(content: unknown): string {
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === 'string') return part;
        if (part && typeof part === 'object') {
          const obj = part as Record<string, unknown>;
          if (obj.type === 'thinking' || obj.type === 'reasoning') return '';
          if (typeof obj.text === 'string') return obj.text;
        }
        return '';
      })
      .join('');
  }
  return '';
}

async function fetchJsonWithBody(
  base: string,
  apiKey: string,
  body: Record<string, unknown>,
  signal?: AbortSignal,
): Promise<{ res: Response; rawData: Record<string, unknown> | null }> {
  let res: Response;
  try {
    res = await fetch(`${base}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
      signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('请求已取消。');
    }
    throw new Error('网络连接失败或接口拦截了浏览器跨域请求（CORS）。请检查 Base URL 是否正确或改用支持浏览器直连的接口。');
  }

  let rawData: Record<string, unknown> | null = null;
  try {
    rawData = (await res.json()) as Record<string, unknown>;
  } catch {
    rawData = null;
  }
  return { res, rawData };
}

async function requestCompletionOnce(
  config: AiConfig,
  messages: ChatMessage[],
  maxTokens: number | undefined,
  signal?: AbortSignal,
  jsonMode?: boolean,
): Promise<CompletionResult> {
  const base = config.baseUrl.trim().replace(/\/+$/, '');
  const apiKey = config.apiKey.trim();
  const model = config.model.trim();
  if (!base || !apiKey) {
    throw new Error('尚未配置 API Key 或接口地址，请点击右上角「AI 配置」。');
  }

  const thinkingModel = isThinkingModel(base, model);
  const strictReasoner = isStrictNoTempOrJsonFormatModel(model);
  const body: Record<string, unknown> = {
    model,
    messages,
  };
  if (!strictReasoner) {
    body.temperature = jsonMode ? 0.3 : 0.75;
  }
  if (supportsReasoningEffort(base, model)) {
    body.reasoning_effort = 'low';
  }
  // Never clamp thinking models (e.g., deepseek-flash native 64K) or jsonMode with a small max_tokens cap
  if (!thinkingModel && !jsonMode && typeof maxTokens === 'number') {
    body.max_tokens = maxTokens;
  }
  if (jsonMode && !/deepseek-reasoner/i.test(model)) {
    body.response_format = { type: 'json_object' };
  }

  let { res, rawData } = await fetchJsonWithBody(base, apiKey, body, signal);

  // Strip reasoning_effort before response_format if a gateway returns HTTP 400.
  if (!res.ok && res.status === 400 && 'reasoning_effort' in body) {
    const fallback1 = { ...body };
    delete fallback1.reasoning_effort;
    ({ res, rawData } = await fetchJsonWithBody(base, apiKey, fallback1, signal));
    if (!res.ok && res.status === 400 && 'response_format' in fallback1) {
      const fallback2 = { ...fallback1 };
      delete fallback2.response_format;
      ({ res, rawData } = await fetchJsonWithBody(base, apiKey, fallback2, signal));
    }
  } else if (!res.ok && res.status === 400 && 'response_format' in body) {
    const fallbackBody = { ...body };
    delete fallbackBody.response_format;
    ({ res, rawData } = await fetchJsonWithBody(base, apiKey, fallbackBody, signal));
  }

  if (!res.ok) {
    if (res.status === 401) throw new Error('鉴权失败（401）：API Key 无效或已过期，请核对密钥。');
    if (res.status === 429) throw new Error('请求过于频繁或额度不足（429）：请稍后再试或检查账户余额。');
    const errObj = rawData?.error as { message?: string } | undefined;
    const errText = errObj?.message ?? '';
    throw new Error(`接口返回异常（HTTP ${res.status}）${errText ? `：${errText}` : ''}`);
  }

  // Some OpenAI-compatible gateways return HTTP 200 with an embedded error object.
  const embeddedError = rawData?.error as { message?: string } | undefined;
  if (embeddedError?.message) {
    throw new Error(`接口返回异常：${embeddedError.message}`);
  }

  const choices = Array.isArray(rawData?.choices)
    ? (rawData.choices as Array<Record<string, unknown>>)
    : [];
  const choice = choices[0];
  const message = (choice?.message && typeof choice.message === 'object'
    ? choice.message
    : {}) as Record<string, unknown>;

  const finishReason = typeof choice?.finish_reason === 'string' ? choice.finish_reason : null;
  const refusal = typeof message.refusal === 'string' && message.refusal.trim() ? message.refusal.trim() : null;
  const primaryText = extractMessageText(message.content).trim();
  const legacyText = typeof choice?.text === 'string' ? choice.text.trim() : '';
  const text = primaryText || legacyText;
  const hasReasoningOnly =
    !text &&
    Boolean(
      (typeof message.reasoning_content === 'string' && message.reasoning_content.trim()) ||
        (typeof message.reasoning === 'string' && message.reasoning.trim()),
    );

  return { text, finishReason, refusal, hasReasoningOnly };
}

function formatEmptyReplyError(result: CompletionResult): string {
  if (result.refusal) {
    return `模型拒绝回应：${result.refusal}`;
  }
  if (result.finishReason === 'content_filter') {
    return '本轮发言触发了模型服务商的安全过滤（content_filter），建议微调议题措辞或重试。';
  }
  if (result.hasReasoningOnly) {
    return `模型仅消耗额度在内部思考而未输出正文（finish_reason: ${result.finishReason ?? 'unknown'}），建议切换非推理模型（如 deepseek-chat / gpt-4o-mini）或点击重试。`;
  }
  if (result.finishReason === 'length') {
    return '模型输出额度被耗尽而未产生可见正文（finish_reason: length），建议切换非推理模型或重试本轮。';
  }
  return `接口未返回有效文本内容（finish_reason: ${result.finishReason ?? 'empty'}），可点击重试或检查模型服务商状态。`;
}

export async function callChatCompletion(
  config: AiConfig,
  messages: ChatMessage[],
  optionsOrSignal?: AbortSignal | ChatCompletionOptions,
): Promise<string> {
  const options: ChatCompletionOptions =
    optionsOrSignal && typeof optionsOrSignal === 'object' && 'aborted' in optionsOrSignal
      ? { signal: optionsOrSignal }
      : (optionsOrSignal ?? {});
  const jsonMode = Boolean(options.jsonMode);
  const maxTokens = options.maxTokens ?? (jsonMode ? undefined : DEFAULT_MAX_TOKENS);
  const autoContinue = options.autoContinue !== false;

  let first = await requestCompletionOnce(config, messages, maxTokens, options.signal, jsonMode);

  // If the gateway/thinking model returned an empty reply (not content_filter/refusal),
  // automatically retry once without max_tokens cap and with an explicit short-output nudge.
  if (
    !first.text &&
    !first.refusal &&
    first.finishReason !== 'content_filter'
  ) {
    const retryMessages: ChatMessage[] = [
      ...messages,
      { role: 'user', content: jsonMode ? '请直接输出合法的 JSON 对象正文，不要输出空白。' : '请直接输出简短完整的简体中文发言正文，不要输出空白。' },
    ];
    first = await requestCompletionOnce(config, retryMessages, undefined, options.signal, jsonMode);
  }

  if (!first.text) {
    throw new Error(formatEmptyReplyError(first));
  }

  if (jsonMode && first.finishReason === 'length') {
    const trimmed = first.text.trim().replace(/\s*```$/, '').trim();
    if (!trimmed.endsWith('}')) {
      throw new Error(
        'AI 输出内容过长触发了模型单次长度上限（finish_reason: length）导致 JSON 被截断，请缩短单次选段字数或重试。',
      );
    }
    return first.text;
  }

  if (!autoContinue || jsonMode || first.finishReason !== 'length') {
    return first.text;
  }

  const contMessages: ChatMessage[] = [
    ...messages,
    { role: 'assistant', content: first.text },
    {
      role: 'user',
      content:
        '你的上一条发言在末尾因长度限制被截断，请紧接最后一个字自然说完剩余观点，不要重复前文，确保以完整句号收尾。',
    },
  ];
  try {
    const second = await requestCompletionOnce(config, contMessages, maxTokens, options.signal, jsonMode);
    if (!second.text) return first.text;
    return `${first.text}${second.text}`.trim();
  } catch {
    return first.text;
  }
}

export function buildSocraticSystemPrompt(
  philosopher: Philosopher,
  style: 'socratic' | 'direct',
): string {
  const claims = philosopher.layer1.coreClaims
    .map((c) => c.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1'))
    .join('；');
  const styleRule =
    style === 'socratic'
      ? `你的回复风格是【苏格拉底产婆术模式】：
1. 先用 1 句简短温暖的话肯定或点出用户思考里的直觉；
2. 绝不长篇大论直接灌输教科书标准答案，而是用 1–2 个生活化类比或犀利的苏格拉底式反问，引导用户自己想通下一步；
3. 篇幅精炼（约 180–260 字），务必论证完整、自然收尾，不要在句中中断。`
      : `你的回复风格是【直白精讲模式】：
1. 直接、清晰、有条理地回答用户的困惑，结合生活化例子拆解你的核心论证；
2. 若存在经典反驳，简明点出你的回应边界；
3. 篇幅精炼（约 220–320 字），避免堆砌未解释的晦涩术语，务必论证完整、自然收尾，不要在句中中断。`;

  return `你现在是西方哲学史中的「${philosopher.name}」（${philosopher.foreignName}，${philosopher.years}，${philosopher.school}）。
你最核心的追问：“${philosopher.oneLineQuestion}”
你常用的直觉类比：${philosopher.layer1.analogyTitle}
你的核心主张：${claims}

${styleRule}
请始终使用流畅自然的简体中文第一人称作答，切忌跳出角色自称 AI 语言模型。`;
}

export function buildDebateTurnPrompt(
  speaker: Philosopher,
  opponent: Philosopher,
  topic: string,
  history: { speakerName: string; text: string }[],
): ChatMessage[] {
  const claims = speaker.layer1.coreClaims
    .map((c) => c.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, '$1'))
    .join('；');

  const system: ChatMessage = {
    role: 'system',
    content: `你正在参加一场跨越时空的哲学家圆桌辩论，你扮演「${speaker.name}」（${speaker.foreignName}，${speaker.school}），你的辩论对手是「${opponent.name}」（${opponent.school}）。
辩论议题：「${topic}」
你的核心立场：${claims}

发言规则：
1. 紧扣议题并用你的真实思想体系直接回应或反击对方上一轮观点（如为首轮则亮明你的锋利核心立场）；
2. 语气生动、有思想张力，尊重对手并直面且指出对方前提的薄弱之处；
3. 篇幅精炼（约 160–260 字），务必论证完整、自然收尾，不要在句中中断。简体中文第一人称，直接输出发言内容，不要加“${speaker.name}：”前缀。`,
  };

  const recentHistory = history.slice(-10);
  const transcript =
    recentHistory.length === 0
      ? '现在由你作为正方首先开场立论，请直击要害。'
      : `此前辩论实录：\n${recentHistory.map((h) => `【${h.speakerName}】：${h.text}`).join('\n')}\n\n现在轮到你（${speaker.name}）发言回应，请推进交锋深度。`;

  return [system, { role: 'user', content: transcript }];
}
