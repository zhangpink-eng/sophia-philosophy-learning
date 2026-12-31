/**
 * shared-core/jsonRepair.ts — 《爱智之径 · Sophia》与《道枢 · DaoShu》共享内核
 * 通过 scripts/sync-shared.mjs 自动镜像至双站独立源码树，保持双仓零依赖独立构建。
 *
 * 字符级状态机修复大模型常见的畸形 JSON：
 * - 双引号字符串内部的裸换行 (\n/\r)、制表符 (\t) 及其他 ASCII 控制字符 (0x00–0x1F)
 * - 字符串内部非法/孤立反斜杠转义（如 \s、\'）
 * - 字符串外部的对象/数组尾随逗号
 */
export function repairLlmJson(input: string): string {
  let out = '';
  let inString = false;
  let escape = false;

  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    const code = ch.charCodeAt(0);

    if (inString) {
      if (escape) {
        escape = false;
        if (
          ch === '"' ||
          ch === '\\' ||
          ch === '/' ||
          ch === 'b' ||
          ch === 'f' ||
          ch === 'n' ||
          ch === 'r' ||
          ch === 't'
        ) {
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
          continue;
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
    throw new Error('模型未返回有效的 JSON 结构，请重试或换一个更具体的典籍章节。');
  }
  const slice = cleaned.slice(start, end + 1);
  try {
    return JSON.parse(slice) as Record<string, unknown>;
  } catch {
    const repaired = repairLlmJson(slice);
    try {
      return JSON.parse(repaired) as Record<string, unknown>;
    } catch {
      throw new Error(
        'AI 返回的数据格式存在瑕疵（已尝试自动修复控制字符与标点仍失败），请重试一次或改用离线模板保存。',
      );
    }
  }
}
