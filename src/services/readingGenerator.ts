import type { ClassicReading, EraId, ReadingPassage } from '../types/philosophy';
import { PHILOSOPHERS } from '../data/philosophers';
import { callChatCompletion, type AiConfig, type ChatMessage } from './aiClient';
import {
  detectExcerptStyle,
  groupPassagesToTarget,
  sanitizeSourceExcerpt,
} from '../shared-core/readingTextTools';

export type ReadableMode = 'auto' | 'translate' | 'preserve';

export interface AiGenerateReadingInput {
  query: string;
  authorHint?: string;
  pastedText?: string;
  passageCount: 3 | 4;
  cleanMarkers?: boolean;
  readableMode?: ReadableMode;
  mergeToTargetCount?: boolean;
}

export interface OfflineCustomReadingInput {
  workTitle: string;
  title?: string;
  authorName: string;
  originalLang?: string;
  rawText: string;
  cleanMarkers?: boolean;
}

function matchPhilosopher(authorName: string, query: string): { id?: string; eraId?: EraId } {
  const haystack = `${authorName} ${query}`.toLowerCase();
  const matched = PHILOSOPHERS.find((p) => {
    const shortZh = p.name.split('（')[0].trim().toLowerCase();
    const lastNameZh = shortZh.includes('·') ? shortZh.split('·').pop()!.trim() : shortZh;
    const foreignParts = p.foreignName.toLowerCase().split(/\s+/).filter((s) => s.length >= 4);
    return (
      (shortZh.length >= 2 && haystack.includes(shortZh)) ||
      (lastNameZh.length >= 2 && haystack.includes(lastNameZh)) ||
      foreignParts.some((part) => haystack.includes(part))
    );
  });
  return matched ? { id: matched.id, eraId: matched.eraId } : {};
}

/**
 * 字符级状态机修复大模型常见的畸形 JSON：
 * - 双引号字符串内部的裸换行 (\n/\r)、制表符 (\t) 及其他 ASCII 控制字符 (0x00–0x1F)
 * - 字符串内部非法/孤立反斜杠转义（如 \s、\'）
 * - 字符串外部的对象/数组尾随逗号
 */
function repairLlmJson(input: string): string {
  let out = '';
  let inString = false;
  let escape = false;

  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    const code = ch.charCodeAt(0);

    if (inString) {
      if (escape) {
        escape = false;
        if (ch === '"' || ch === '\\' || ch === '/' || ch === 'b' || ch === 'f' || ch === 'n' || ch === 'r' || ch === 't') {
          out += '\\' + ch;
        } else if (ch === 'u' && /^[0-9a-fA-F]{4}$/.test(input.slice(i + 1, i + 5))) {
          out += '\\u' + input.slice(i + 1, i + 5);
          i += 4;
        } else if (ch === '\n') {
          out += '\\n';
        } else if (ch === '\r') {
          if (input[i + 1] === '\n') i += 1;
          out += '\\n';
        } else if (ch === '\t') {
          out += '\\t';
        } else if (code < 0x20) {
          // 丢弃其他不可见控制字符
        } else {
          // 非法转义字符（如 \s、\'），保留反斜杠本身避免 JSON.parse 报错
          out += '\\\\' + ch;
        }
        continue;
      }

      if (ch === '\\') {
        escape = true;
        continue;
      }
      if (ch === '"') {
        inString = false;
        out += ch;
        continue;
      }
      if (ch === '\n') {
        out += '\\n';
        continue;
      }
      if (ch === '\r') {
        if (input[i + 1] === '\n') i += 1;
        out += '\\n';
        continue;
      }
      if (ch === '\t') {
        out += '\\t';
        continue;
      }
      if (code < 0x20) {
        // 清理 0x00–0x1F 中除 \n/\r/\t 外的控制字符（如 \u0007、\u0000 等）
        continue;
      }
      out += ch;
    } else {
      if (ch === '"') {
        inString = true;
        out += ch;
      } else if (ch === ',') {
        let j = i + 1;
        while (j < input.length && /\s/.test(input[j])) j += 1;
        if (input[j] === '}' || input[j] === ']') {
          continue; // 移除尾随逗号
        }
        out += ch;
      } else {
        out += ch;
      }
    }
  }

  if (escape) out += '\\\\';
  return out;
}

export function parseLlmJsonObject(raw: string): Record<string, unknown> {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) {
    throw new Error('模型未返回有效的 JSON 结构，请重试或换一个更具体的书名/主题。');
  }
  const slice = cleaned.slice(start, end + 1);
  try {
    return JSON.parse(slice) as Record<string, unknown>;
  } catch {
    const repaired = repairLlmJson(slice);
    try {
      return JSON.parse(repaired) as Record<string, unknown>;
    } catch {
      throw new Error('AI 返回的数据格式存在瑕疵（已尝试自动修复控制字符与标点仍失败），请重试一次或缩短输入内容。');
    }
  }
}

function extractJsonObject(raw: string): Record<string, unknown> {
  return parseLlmJsonObject(raw);
}

function sanitizePassages(rawPassages: unknown, fallbackIdPrefix: string): ReadingPassage[] {
  if (!Array.isArray(rawPassages) || rawPassages.length === 0) {
    throw new Error('返回结果缺少有效段落，请重试。');
  }
  return rawPassages.slice(0, 6).map((item, idx) => {
    const obj = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
    const logic = (obj.logicBreakdown && typeof obj.logicBreakdown === 'object'
      ? obj.logicBreakdown
      : {}) as Record<string, unknown>;
    const chinese = typeof obj.chinese === 'string' && obj.chinese.trim() ? obj.chinese.trim() : '（待补全正文）';
    const keyWordsRaw = Array.isArray(obj.keyWords) ? obj.keyWords : [];
    const keyWords = keyWordsRaw
      .filter((kw): kw is Record<string, unknown> => Boolean(kw && typeof kw === 'object'))
      .slice(0, 3)
      .map((kw) => ({
        word: typeof kw.word === 'string' ? kw.word : '关键词',
        original: typeof kw.original === 'string' ? kw.original : '',
        nuance: typeof kw.nuance === 'string' ? kw.nuance : '',
      }));

    const microRaw = obj.microCheck && typeof obj.microCheck === 'object'
      ? (obj.microCheck as Record<string, unknown>)
      : null;
    const microOptions =
      microRaw && Array.isArray(microRaw.options)
        ? microRaw.options
            .filter((o): o is Record<string, unknown> => Boolean(o && typeof o === 'object'))
            .slice(0, 3)
            .map((o) => ({
              label: typeof o.label === 'string' ? o.label : '选项',
              isCorrect: Boolean(o.isCorrect),
              explanation: typeof o.explanation === 'string' ? o.explanation : '',
            }))
        : [];

    return {
      id: `${fallbackIdPrefix}-p${idx + 1}`,
      marker: typeof obj.marker === 'string' && obj.marker.trim() ? obj.marker.trim() : `§${idx + 1}`,
      heading: typeof obj.heading === 'string' && obj.heading.trim() ? obj.heading.trim() : `第 ${idx + 1} 段精读`,
      chinese,
      original: typeof obj.original === 'string' && obj.original.trim() ? obj.original.trim() : undefined,
      originalLang:
        typeof obj.originalLang === 'string' && obj.originalLang.trim()
          ? obj.originalLang.trim()
          : undefined,
      keySentence:
        typeof obj.keySentence === 'string' && obj.keySentence.trim()
          ? obj.keySentence.trim()
          : chinese.split(/[。！？]/)[0] || chinese.slice(0, 40),
      logicBreakdown: {
        premise: typeof logic.premise === 'string' && logic.premise.trim() ? logic.premise.trim() : '识别本段出发前提与背景设定。',
        inference: typeof logic.inference === 'string' && logic.inference.trim() ? logic.inference.trim() : '观察作者如何从前提到结论推进论证。',
        conclusion: typeof logic.conclusion === 'string' && logic.conclusion.trim() ? logic.conclusion.trim() : '提炼本段最核心的哲学断言。',
      },
      keyWords,
      hiddenTarget:
        typeof obj.hiddenTarget === 'string' && obj.hiddenTarget.trim()
          ? obj.hiddenTarget.trim()
          : '结合该作者所处时代思潮，思考本段正在回应哪一种常见误解或对立学派。',
      microCheck:
        microRaw && typeof microRaw.question === 'string' && microOptions.length >= 2
          ? {
              question: microRaw.question,
              options: microOptions.some((o) => o.isCorrect)
                ? microOptions
                : microOptions.map((o, i) => ({ ...o, isCorrect: i === 0 })),
            }
          : undefined,
    };
  });
}

export async function generateCustomReadingWithAi(
  config: AiConfig,
  input: AiGenerateReadingInput,
  onProgress?: (p: EnrichProgress) => void,
): Promise<ClassicReading> {
  const query = input.query.trim();
  if (!query) throw new Error('请输入想要精读的书名、章节或哲学主题。');

  // When source text is provided (e.g. from e-book selection or pasted excerpt),
  // keep the exact cleaned source locally and run batched 4D enrichment + optional readable Chinese translation.
  if (input.pastedText?.trim()) {
    const shouldClean = input.cleanMarkers !== false;
    const rawBlocks = input.pastedText
      .split(/\n{2,}/)
      .map((b) => (shouldClean ? sanitizeSourceExcerpt(b) : b.trim()))
      .filter(Boolean);
    const orderedUnits =
      input.mergeToTargetCount !== false
        ? groupPassagesToTarget(rawBlocks, input.passageCount)
        : rawBlocks.slice(0, 12);

    const combinedText = orderedUnits.join('\n\n');
    const style = detectExcerptStyle(combinedText);
    const mode: ReadableMode = input.readableMode ?? 'auto';
    const shouldTranslate =
      mode === 'translate' ? true : mode === 'preserve' ? false : style.needsReadableTranslation;

    const parts = query.split(/\s*·\s*/).map((s) => s.trim()).filter(Boolean);
    const workTitle = parts.length >= 2 ? parts[0] : query;
    const chapterTitle = parts.length >= 2 ? parts.slice(1).join(' · ') : undefined;
    const formattedWork = workTitle.startsWith('《') ? workTitle : `《${workTitle}》`;
    const authorName = input.authorHint?.trim() || '哲学家';
    const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const match = matchPhilosopher(authorName, `${formattedWork} ${chapterTitle ?? ''}`);

    const sourceLangLabel =
      style.kind === 'foreign'
        ? style.detectedLang
        : style.kind === 'classical-zh'
          ? '古汉语'
          : '原书选段';

    const draftPassages: ReadingPassage[] = orderedUnits.map((text, idx) => {
      const firstSentence = text.split(/[。！？.!?\n]/)[0]?.trim() || text.slice(0, 36);
      return {
        id: `${id}-p${idx + 1}`,
        marker: `选段 ${idx + 1}`,
        heading: `第 ${idx + 1} 段 · 精读`,
        chinese: shouldTranslate ? '（待生成易读现代中文精译）' : text,
        original: shouldTranslate ? text : undefined,
        originalLang: shouldTranslate ? sourceLangLabel : undefined,
        keySentence: shouldTranslate ? '' : firstSentence,
        logicBreakdown: {
          premise: '',
          inference: '',
          conclusion: '',
        },
        keyWords: [],
        hiddenTarget: '',
      };
    });

    const draft: ClassicReading = {
      id,
      title: chapterTitle ? `${workTitle.replace(/^《|》$/g, '')} · ${chapterTitle}` : `${formattedWork} · 主题细读`,
      workTitle: formattedWork,
      originalWorkTitle: formattedWork,
      philosopherId: match.id,
      authorName,
      eraId: match.eraId,
      period: '自选扩展',
      difficulty: '进阶',
      estimatedMinutes: Math.max(6, draftPassages.length * 4),
      originalLang: style.kind === 'modern-zh' ? '中文' : style.detectedLang,
      copyrightMode: 'custom',
      intro: `围绕「${formattedWork}」选段生成的四维细读专题。`,
      readingTips: '对照原书选段与现代中文精译，拆解逻辑骨架与隐形对手。',
      passages: draftPassages,
      isCustom: true,
      createdAt: Date.now(),
    };

    return enrichCustomReadingWithAi(config, draft, onProgress, {
      translateFromOriginal: shouldTranslate,
      includeFullMetadata: true,
      queryHint: query,
    });
  }

  const system: ChatMessage = {
    role: 'system',
    content: `你是一位严谨、擅长把艰深原典拆解得通透迷人的哲学导师。请根据用户提供的「书名 / 章节 / 主题」，生成一份可直接用于双栏文本细读工作台的结构化 JSON 对象。

版权与准确性原则：
1. 若为公版经典（如古希腊、中世纪、近代、19 世纪及更早著作，或中国古代典籍），请提供忠实流畅的中文精译片段及原语短句；
2. 若为受现代版权保护的 20 世纪后期/当代著作，请采用“不超过 1 句的经典核心短引 + 忠实严谨的结构化转述精析”，切勿大段照搬原书；
3. 严禁虚构章节号或假冒引文，若不确定精确卷页，请用“核心选段 I / II”标注。

字数与格式要求（保持精炼，避免冗长）：
- 每段 chinese：100–180 字；
- logicBreakdown 的 premise / inference / conclusion 各 25–55 字；
- keyWords：1–2 个词条，每条 nuance 30–55 字；
- hiddenTarget：30–55 字；microCheck 解析 20–45 字。
必须严格只输出合法 JSON（不要附加任何多余解释文字；JSON 字符串值内禁止出现未转义换行符，如需换行请使用 \\n），格式如下：
{
  "title": "吸引人的细读专题标题（10–20字）",
  "workTitle": "《书名》及章节名",
  "originalWorkTitle": "原语书名及年份",
  "authorName": "作者中文名",
  "period": "写作年代",
  "difficulty": "入门 或 进阶 或 硬核",
  "estimatedMinutes": 12,
  "originalLang": "原著语种（如 古希腊语/拉丁语/德语/法语/英语/古汉语）",
  "copyrightMode": "public-domain 或 guided-excerpt",
  "intro": "2 句简明导读，说明这段文本为何值得细读",
  "readingTips": "1–2 句阅读抓手提示",
  "passages": [
    {
      "marker": "章节编号或核心短引 I",
      "heading": "本段小标题",
      "chinese": "100–180 字的精译正文或忠实精析",
      "original": "对应原语核心句（1–2 句）",
      "originalLang": "原语种",
      "keySentence": "摘自 chinese 字段内的最关键一句论点句",
      "logicBreakdown": {
        "premise": "核心前提（25–55字）",
        "inference": "推论/论证机关（25–55字）",
        "conclusion": "核心结论（25–55字）"
      },
      "keyWords": [
        { "word": "中文关键词", "original": "原语拼写", "nuance": "译名容易丢失的哲学分量（30–55字）" }
      ],
      "hiddenTarget": "本段暗中反驳的对立观点或时代成见（30–55字）",
      "microCheck": {
        "question": "1 道检验是否读懂弦外之音的题",
        "options": [
          { "label": "正确选项", "isCorrect": true, "explanation": "简短解析（20–45字）" },
          { "label": "常见误读干扰项", "isCorrect": false, "explanation": "简短解析（20–45字）" }
        ]
      }
    }
  ]
}`,
  };

  const userParts = [
    `请为以下目标生成 ${input.passageCount} 个适合逐段精读的核心片段：`,
    `- 书名 / 章节 / 主题：${query}`,
  ];
  if (input.authorHint?.trim()) userParts.push(`- 作者提示：${input.authorHint.trim()}`);

  const rawReply = await callChatCompletion(
    config,
    [system, { role: 'user', content: userParts.join('\n') }],
    { autoContinue: false, jsonMode: true },
  );

  const parsed = extractJsonObject(rawReply);
  const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const authorName = typeof parsed.authorName === 'string' && parsed.authorName.trim()
    ? parsed.authorName.trim()
    : input.authorHint?.trim() || '哲学家';
  const workTitle = typeof parsed.workTitle === 'string' && parsed.workTitle.trim()
    ? parsed.workTitle.trim()
    : query.startsWith('《') ? query : `《${query}》`;
  const match = matchPhilosopher(authorName, `${query} ${workTitle}`);
  const difficulty =
    parsed.difficulty === '入门' || parsed.difficulty === '硬核' ? parsed.difficulty : '进阶';

  return {
    id,
    title: typeof parsed.title === 'string' && parsed.title.trim() ? parsed.title.trim() : `${workTitle} · 主题细读`,
    workTitle,
    originalWorkTitle:
      typeof parsed.originalWorkTitle === 'string' && parsed.originalWorkTitle.trim()
        ? parsed.originalWorkTitle.trim()
        : workTitle,
    philosopherId: match.id,
    authorName,
    eraId: match.eraId,
    period: typeof parsed.period === 'string' && parsed.period.trim() ? parsed.period.trim() : '自选扩展',
    difficulty,
    estimatedMinutes:
      typeof parsed.estimatedMinutes === 'number' && parsed.estimatedMinutes > 0
        ? Math.round(parsed.estimatedMinutes)
        : input.passageCount * 4,
    originalLang:
      typeof parsed.originalLang === 'string' && parsed.originalLang.trim()
        ? parsed.originalLang.trim()
        : '中文',
    copyrightMode: parsed.copyrightMode === 'public-domain' ? 'public-domain' : 'guided-excerpt',
    intro:
      typeof parsed.intro === 'string' && parsed.intro.trim()
        ? parsed.intro.trim()
        : `围绕「${query}」自动生成的经典细读专题，可配合逐段批注与苏格拉底对话进一步深化理解。`,
    readingTips:
      typeof parsed.readingTips === 'string' && parsed.readingTips.trim()
        ? parsed.readingTips.trim()
        : '点击左侧任意段落即可联动右侧逻辑拆骨、原语考据与微检；也可就段落随时向作者发问。',
    passages: sanitizePassages(parsed.passages, id),
    isCustom: true,
    createdAt: Date.now(),
  };
}

export function createOfflineCustomReading(input: OfflineCustomReadingInput): ClassicReading {
  const workTitle = input.workTitle.trim() || '自选经典';
  const formattedWork = workTitle.startsWith('《') ? workTitle : `《${workTitle}》`;
  const authorName = input.authorName.trim() || '未知作者';
  const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const match = matchPhilosopher(authorName, `${formattedWork} ${input.title ?? ''}`);

  const shouldClean = input.cleanMarkers !== false;
  const blocks = input.rawText
    .split(/\n{2,}/)
    .map((b) => (shouldClean ? sanitizeSourceExcerpt(b) : b.trim()))
    .filter(Boolean);

  let chunks = blocks;
  if (blocks.length === 1 && blocks[0].length > 260) {
    const sentences = blocks[0].match(/[^。！？.!?]+[。！？.!?]?/g) ?? [blocks[0]];
    chunks = [];
    let buf = '';
    for (const s of sentences) {
      if (buf.length + s.length > 220 && buf) {
        chunks.push(buf.trim());
        buf = s;
      } else {
        buf += s;
      }
    }
    if (buf.trim()) chunks.push(buf.trim());
  }

  const finalChunks = chunks.slice(0, 12);
  if (finalChunks.length === 0) {
    throw new Error('请粘贴至少一段想要精读的原文或译文。');
  }

  const passages: ReadingPassage[] = finalChunks.map((text, idx) => {
    const firstSentence = text.split(/[。！？]/)[0]?.trim() || text.slice(0, 36);
    return {
      id: `${id}-p${idx + 1}`,
      marker: `自选 §${idx + 1}`,
      heading: `第 ${idx + 1} 段 · 待精解`,
      chinese: text,
      originalLang: input.originalLang?.trim() || undefined,
      keySentence: firstSentence,
      logicBreakdown: {
        premise: '离线自建段落：可先在下方批注中写下作者这段话的出发假设。',
        inference: '提示：配置 AI API Key 后点击工作台顶部「AI 补全四维精解」即可自动拆骨。',
        conclusion: firstSentence,
      },
      keyWords: [],
      hiddenTarget: '思考：这段文字正在回应什么常见偏见或哪一位哲学对手？',
    };
  });

  return {
    id,
    title: input.title?.trim() || `${formattedWork} · 个人细读`,
    workTitle: formattedWork,
    originalWorkTitle: formattedWork,
    philosopherId: match.id,
    authorName,
    eraId: match.eraId,
    period: '离线自建',
    difficulty: '进阶',
    estimatedMinutes: Math.max(5, passages.length * 3),
    originalLang: input.originalLang?.trim() || '中文',
    copyrightMode: 'custom',
    intro: `由你手动导入的「${formattedWork}」精读文本，已自动切分为 ${passages.length} 个段落。支持逐段批注、划句收藏及一键 AI 补全四维精解。`,
    readingTips: '先自己逐段标出前提与疑问并写下批注；若已配置 BYOK API Key，可点击右上角「AI 补全四维精解」获得深度拆解。',
    passages,
    isCustom: true,
    createdAt: Date.now(),
  };
}

export interface EnrichProgress {
  completed: number;
  total: number;
  batchStart: number;
  batchEnd: number;
}

export interface EnrichOptions {
  translateFromOriginal?: boolean;
  includeFullMetadata?: boolean;
  queryHint?: string;
}

interface EnrichMetaResult {
  title?: string;
  originalWorkTitle?: string;
  period?: string;
  difficulty?: ClassicReading['difficulty'];
  originalLang?: string;
  intro?: string;
  readingTips?: string;
}

function mergeEnrichedPassage(
  orig: ReadingPassage,
  raw: Record<string, unknown> | undefined,
  globalNumber: number,
  translateFromOriginal: boolean,
): ReadingPassage {
  const obj = raw ?? {};
  const logic = (obj.logicBreakdown && typeof obj.logicBreakdown === 'object'
    ? obj.logicBreakdown
    : {}) as Record<string, unknown>;

  const keyWordsRaw = Array.isArray(obj.keyWords) ? obj.keyWords : [];
  const keyWords = keyWordsRaw
    .filter((kw): kw is Record<string, unknown> => Boolean(kw && typeof kw === 'object'))
    .slice(0, 3)
    .map((kw) => ({
      word: typeof kw.word === 'string' ? kw.word : '关键词',
      original: typeof kw.original === 'string' ? kw.original : '',
      nuance: typeof kw.nuance === 'string' ? kw.nuance : '',
    }));

  const microRaw =
    obj.microCheck && typeof obj.microCheck === 'object'
      ? (obj.microCheck as Record<string, unknown>)
      : null;
  const microOptions =
    microRaw && Array.isArray(microRaw.options)
      ? microRaw.options
          .filter((o): o is Record<string, unknown> => Boolean(o && typeof o === 'object'))
          .slice(0, 3)
          .map((o) => ({
            label: typeof o.label === 'string' ? o.label : '选项',
            isCorrect: Boolean(o.isCorrect),
            explanation: typeof o.explanation === 'string' ? o.explanation : '',
          }))
      : [];

  const nextChinese =
    translateFromOriginal && typeof obj.chinese === 'string' && obj.chinese.trim()
      ? obj.chinese.trim()
      : translateFromOriginal
        ? orig.original || orig.chinese
        : orig.chinese;

  const fallbackKeySentence =
    nextChinese.split(/[。！？]/)[0]?.trim() || nextChinese.slice(0, 40);

  return {
    id: orig.id,
    marker:
      typeof obj.marker === 'string' && obj.marker.trim()
        ? obj.marker.trim()
        : orig.marker || `§${globalNumber}`,
    heading:
      typeof obj.heading === 'string' && obj.heading.trim()
        ? obj.heading.trim()
        : orig.heading || `第 ${globalNumber} 段精读`,
    chinese: nextChinese,
    original: translateFromOriginal
      ? orig.original
      : typeof obj.original === 'string' && obj.original.trim()
        ? obj.original.trim()
        : orig.original,
    originalLang: translateFromOriginal
      ? orig.originalLang || (typeof obj.originalLang === 'string' && obj.originalLang.trim() ? obj.originalLang.trim() : undefined)
      : typeof obj.originalLang === 'string' && obj.originalLang.trim()
        ? obj.originalLang.trim()
        : orig.originalLang,
    keySentence:
      typeof obj.keySentence === 'string' && obj.keySentence.trim()
        ? obj.keySentence.trim()
        : orig.keySentence || fallbackKeySentence,
    logicBreakdown: {
      premise:
        typeof logic.premise === 'string' && logic.premise.trim()
          ? logic.premise.trim()
          : orig.logicBreakdown?.premise || '识别本段出发前提与背景设定。',
      inference:
        typeof logic.inference === 'string' && logic.inference.trim()
          ? logic.inference.trim()
          : orig.logicBreakdown?.inference || '观察作者如何从前提到结论推进论证。',
      conclusion:
        typeof logic.conclusion === 'string' && logic.conclusion.trim()
          ? logic.conclusion.trim()
          : orig.logicBreakdown?.conclusion || '提炼本段最核心的哲学断言。',
    },
    keyWords: keyWords.length > 0 ? keyWords : orig.keyWords,
    hiddenTarget:
      typeof obj.hiddenTarget === 'string' && obj.hiddenTarget.trim()
        ? obj.hiddenTarget.trim()
        : orig.hiddenTarget || '结合该作者所处时代思潮，思考本段正在回应哪一种常见误解或对立学派。',
    microCheck:
      microRaw && typeof microRaw.question === 'string' && microOptions.length >= 2
        ? {
            question: microRaw.question,
            options: microOptions.some((o) => o.isCorrect)
              ? microOptions
              : microOptions.map((o, i) => ({ ...o, isCorrect: i === 0 })),
          }
        : orig.microCheck,
  };
}

async function enrichBatchOnce(
  config: AiConfig,
  reading: ClassicReading,
  batch: ReadingPassage[],
  startIndex: number,
  includeMeta: boolean,
  options: EnrichOptions,
): Promise<{
  meta: EnrichMetaResult;
  passages: ReadingPassage[];
}> {
  const translateMode = Boolean(options.translateFromOriginal);
  const fullMeta = includeMeta && Boolean(options.includeFullMetadata);
  const startLabel = startIndex + 1;
  const endLabel = startIndex + batch.length;
  const pasted = batch
    .map((p, offset) => {
      const src = translateMode ? (p.original || p.chinese) : p.chinese;
      return `【第 ${startIndex + offset + 1} 段】\n${src.slice(0, 2600)}`;
    })
    .join('\n\n');

  const metaFields = fullMeta
    ? `  "title": "吸引人的细读专题标题（10–20字）",\n  "originalWorkTitle": "原语书名及年份（如无法确定则填中文书名）",\n  "period": "写作年代",\n  "difficulty": "入门 或 进阶 或 硬核",\n  "originalLang": "真实原著语种（如 古希腊语/拉丁语/德语/法语/英语/古汉语）",\n  "intro": "2 句精炼导读（60–90字）",\n  "readingTips": "1–2 句细读抓手（40–70字）",\n`
    : includeMeta
      ? `  "intro": "2 句精炼导读（60字内）",\n  "readingTips": "1–2 句细读抓手（60字内）",\n`
      : '';

  const chineseRule = translateMode
    ? `1. 系统已在本地完整保留每段的原书选段（original），严禁在输出中重复 original 原文字段；请为每段输出忠实、流畅、易读的现代中文精译 "chinese"（紧扣原段每一层论点，去除生涩语病与翻译腔，不漏意也不凭空编造）；`
    : `1. 严禁输出 chinese 原文字段（系统已在本地保留净洗后的原段正文），请只输出精解字段与简短原语核心句对照（如能确认）；`;

  const chineseField = translateMode
    ? `      "chinese": "忠实流畅易读的现代中文精译（对应本段全部要义）",\n`
    : `      "original": "如能确认外文/古文原语核心短句请填写（1–2 句），否则留空字符串",\n      "originalLang": "原语种（可选）",\n`;

  const system: ChatMessage = {
    role: 'system',
    content: `你是一位严谨、擅长把艰深原典拆解得通透迷人的哲学细读导师。用户已提供自选原书中的第 ${startLabel}–${endLabel} 段（共 ${batch.length} 段），请补全与「AI 自动获取精读片段」同等质感的四维精解 JSON。
重要规则：
${chineseRule}
2. 每项必须带准确的 "index"（整数，对应用户标注的段号 ${startLabel} 到 ${endLabel}）；
3. 保持精炼以防输出截断：logicBreakdown 的 premise / inference / conclusion 各 25–55 字；keyWords 输出 1–2 个词条，每条 nuance 30–55 字；hiddenTarget 30–55 字；microCheck 的每条 explanation 20–45 字；
4. keySentence 必须摘自${translateMode ? '你生成的 chinese 字段中' : '本段原文中'}最核心的一句论点句；
5. 必须严格只输出合法 JSON 对象；所有双引号内禁止出现未转义换行符或未转义英文双引号（如需引用请用中文弯引号“”或单引号，换行请用 \\n）。

返回结构如下：
{
${metaFields}  "passages": [
    {
      "index": ${startLabel},
      "marker": "语义化章节标号或核心短引（如 选段 I / §1）",
      "heading": "本段小标题（6–14字）",
${chineseField}      "keySentence": "最核心的一句论点句",
      "logicBreakdown": { "premise": "前提（25–55字）", "inference": "推论（25–55字）", "conclusion": "结论（25–55字）" },
      "keyWords": [ { "word": "中文词", "original": "原语或拼音", "nuance": "译名容易丢失的哲学分量（30–55字）" } ],
      "hiddenTarget": "本段暗中反驳的对立观点或时代成见（30–55字）",
      "microCheck": {
        "question": "检验是否读懂弦外之音的问题",
        "options": [
          { "label": "正确选项", "isCorrect": true, "explanation": "简短解析（20–45字）" },
          { "label": "常见误读干扰项", "isCorrect": false, "explanation": "简短解析（20–45字）" }
        ]
      }
    }
  ]
}`,
  };

  const user = `著作：${reading.workTitle}\n作者：${reading.authorName}\n当前识别语种：${reading.originalLang}${options.queryHint ? `\n来源线索：${options.queryHint}` : ''}\n\n请基于以下第 ${startLabel}–${endLabel} 段原书选段生成精读内容：\n${pasted}`;

  const rawReply = await callChatCompletion(
    config,
    [system, { role: 'user', content: user }],
    { autoContinue: false, jsonMode: true },
  );
  const parsed = extractJsonObject(rawReply);

  if (!Array.isArray(parsed.passages) || parsed.passages.length === 0) {
    throw new Error(`第 ${startLabel}–${endLabel} 段返回结果缺少有效 passages 数组，请重试。`);
  }

  const rawItems = parsed.passages.filter(
    (item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'),
  );

  const merged = batch.map((orig, offset) => {
    const globalNumber = startIndex + offset + 1;
    const byIndex = rawItems.find(
      (item) => typeof item.index === 'number' && Math.round(item.index) === globalNumber,
    );
    const matched = byIndex ?? rawItems[offset];
    return mergeEnrichedPassage(orig, matched, globalNumber, translateMode);
  });

  const meta: EnrichMetaResult = {};
  if (includeMeta) {
    if (typeof parsed.intro === 'string' && parsed.intro.trim()) meta.intro = parsed.intro.trim();
    if (typeof parsed.readingTips === 'string' && parsed.readingTips.trim()) {
      meta.readingTips = parsed.readingTips.trim();
    }
    if (fullMeta) {
      if (typeof parsed.title === 'string' && parsed.title.trim()) meta.title = parsed.title.trim();
      if (typeof parsed.originalWorkTitle === 'string' && parsed.originalWorkTitle.trim()) {
        meta.originalWorkTitle = parsed.originalWorkTitle.trim();
      }
      if (typeof parsed.period === 'string' && parsed.period.trim()) {
        meta.period = parsed.period.trim();
      }
      if (parsed.difficulty === '入门' || parsed.difficulty === '进阶' || parsed.difficulty === '硬核') {
        meta.difficulty = parsed.difficulty;
      }
      if (typeof parsed.originalLang === 'string' && parsed.originalLang.trim()) {
        meta.originalLang = parsed.originalLang.trim();
      }
    }
  }

  return { meta, passages: merged };
}

export async function enrichCustomReadingWithAi(
  config: AiConfig,
  reading: ClassicReading,
  onProgress?: (p: EnrichProgress) => void,
  options: EnrichOptions = {},
): Promise<ClassicReading> {
  const total = reading.passages.length;
  if (total === 0) return reading;

  const BATCH_SIZE = 2;
  const enrichedPassages: ReadingPassage[] = [...reading.passages];
  let nextTitle = reading.title;
  let nextOriginalWorkTitle = reading.originalWorkTitle;
  let nextPeriod = reading.period;
  let nextDifficulty = reading.difficulty;
  let nextOriginalLang = reading.originalLang;
  let nextIntro = reading.intro;
  let nextReadingTips = reading.readingTips;

  const applyMeta = (meta: EnrichMetaResult) => {
    if (meta.title) nextTitle = meta.title;
    if (meta.originalWorkTitle) nextOriginalWorkTitle = meta.originalWorkTitle;
    if (meta.period) nextPeriod = meta.period;
    if (meta.difficulty) nextDifficulty = meta.difficulty;
    if (meta.originalLang) nextOriginalLang = meta.originalLang;
    if (meta.intro) nextIntro = meta.intro;
    if (meta.readingTips) nextReadingTips = meta.readingTips;
  };

  for (let start = 0; start < total; start += BATCH_SIZE) {
    const end = Math.min(start + BATCH_SIZE, total);
    const batch = reading.passages.slice(start, end);
    const isFirstBatch = start === 0;

    onProgress?.({
      completed: start,
      total,
      batchStart: start + 1,
      batchEnd: end,
    });

    try {
      const result = await enrichBatchOnce(config, reading, batch, start, isFirstBatch, options);
      applyMeta(result.meta);
      result.passages.forEach((p, offset) => {
        enrichedPassages[start + offset] = p;
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      if (batch.length > 1 && message.includes('finish_reason: length')) {
        // Auto-split oversized 2-passage batch into single-passage calls
        for (let offset = 0; offset < batch.length; offset += 1) {
          const singleStart = start + offset;
          onProgress?.({
            completed: singleStart,
            total,
            batchStart: singleStart + 1,
            batchEnd: singleStart + 1,
          });
          const singleResult = await enrichBatchOnce(
            config,
            reading,
            [batch[offset]],
            singleStart,
            isFirstBatch && offset === 0,
            options,
          );
          applyMeta(singleResult.meta);
          enrichedPassages[singleStart] = singleResult.passages[0];
        }
      } else {
        throw err;
      }
    }
  }

  onProgress?.({
    completed: total,
    total,
    batchStart: total,
    batchEnd: total,
  });

  const match = matchPhilosopher(reading.authorName, `${reading.workTitle} ${nextTitle}`);

  return {
    ...reading,
    title: nextTitle,
    originalWorkTitle: nextOriginalWorkTitle,
    period: nextPeriod,
    difficulty: nextDifficulty,
    originalLang: nextOriginalLang,
    intro: nextIntro,
    readingTips: nextReadingTips,
    philosopherId: reading.philosopherId ?? match.id,
    eraId: reading.eraId ?? match.eraId,
    passages: enrichedPassages,
  };
}
