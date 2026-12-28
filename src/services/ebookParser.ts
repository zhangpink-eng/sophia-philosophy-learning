export type EbookFormat = 'epub' | 'txt' | 'md' | 'html';

export interface EbookChapter {
  id: string;
  index: number;
  title: string;
  paragraphs: string[];
  charCount: number;
}

export interface ParsedEbook {
  id: string;
  title: string;
  author: string;
  format: EbookFormat;
  fileName: string;
  fileSize: number;
  totalChars: number;
  chapters: EbookChapter[];
  uploadedAt: number;
}

interface ZipEntry {
  path: string;
  method: number;
  compressedSize: number;
  uncompressedSize: number;
  localHeaderOffset: number;
}

const EOCD_SIGNATURE = 0x06054b50;
const CD_SIGNATURE = 0x02014b50;
const LH_SIGNATURE = 0x04034b50;

const DB_NAME = 'sophia_ebooks_idb_v1';
const DB_VERSION = 1;
const STORE_NAME = 'books';

const MIN_CHUNK_CHARS = 3500;
const TARGET_CHUNK_CHARS = 4000;
const MAX_CHUNK_CHARS = 4500;

const BOILERPLATE_TITLE_RE =
  /^(?:cover|封面|扉页|版权|版权页|copyright|title\s*page|table\s*of\s*contents|contents|目录|书名页|出版信息|colophon)$/i;

const CHAPTER_HEADING_RES: RegExp[] = [
  /^#{1,2}\s+(.+)$/,
  /^第[一二三四五六七八九十百千万零〇两0-9]+[章回卷节篇品部集讲](?:[\s：:·、—\-].{0,50})?$/,
  /^卷[一二三四五六七八九十百零〇0-9]+(?:[\s：:·、—\-].{0,50})?$/,
  /^(?:序言|序章|自序|前言|导言|导论|引论|绪论|楔子|引子|后记|结语|尾声|跋|附录[一二三四五六七八九十0-9]*)(?:[\s：:·—\-].{0,40})?$/,
  /^(?:(?:Chapter|Part|Book|Section)\s+(?:[IVXLCDM]+|\d+|One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven|Twelve)(?:[\s:.\-—].{0,60})?|(?:Prologue|Epilogue|Preface|Introduction|Afterword)(?:[\s:.\-—].{0,40})?)$/i,
];

function genId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function getFileExtension(fileName: string): string {
  const dot = fileName.lastIndexOf('.');
  return dot === -1 ? '' : fileName.slice(dot + 1).toLowerCase();
}

function stripExtension(fileName: string): string {
  const base = fileName.replace(/^.*[\\/]/, '');
  const dot = base.lastIndexOf('.');
  return (dot === -1 ? base : base.slice(0, dot)).trim() || '未命名书籍';
}

function normalizeZipPath(path: string): string {
  let clean = path.replace(/\\/g, '/').split('#')[0].split('?')[0];
  try {
    clean = decodeURIComponent(clean);
  } catch {
    // keep raw path if percent-encoding is malformed
  }
  const parts = clean.split('/');
  const out: string[] = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') {
      out.pop();
    } else {
      out.push(part);
    }
  }
  return out.join('/');
}

function resolveZipPath(baseFilePath: string, relativeHref: string): string {
  const cleanHref = relativeHref.split('#')[0].split('?')[0];
  if (cleanHref.startsWith('/')) {
    return normalizeZipPath(cleanHref);
  }
  const lastSlash = baseFilePath.lastIndexOf('/');
  const baseDir = lastSlash === -1 ? '' : baseFilePath.slice(0, lastSlash);
  return normalizeZipPath(baseDir ? `${baseDir}/${cleanHref}` : cleanHref);
}

function decodeTextBytes(bytes: Uint8Array): string {
  if (bytes.length === 0) return '';
  if (bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    return new TextDecoder('utf-8').decode(bytes.subarray(3));
  }
  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
    return new TextDecoder('utf-16le').decode(bytes.subarray(2));
  }
  if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
    return new TextDecoder('utf-16be').decode(bytes.subarray(2));
  }
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    try {
      return new TextDecoder('gb18030').decode(bytes);
    } catch {
      return new TextDecoder('utf-8').decode(bytes);
    }
  }
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    });
}

function cleanParagraphText(text: string): string {
  return text
    .replace(/\u00a0/g, ' ')
    .replace(/\u3000+/g, ' ')
    .replace(/[\t\r\n]+/g, ' ')
    .replace(/ {2,}/g, ' ')
    .trim();
}

function countChars(paragraphs: string[]): number {
  return paragraphs.reduce((sum, p) => sum + p.length, 0);
}

function buildChapter(bookId: string, index: number, title: string, paragraphs: string[]): EbookChapter {
  const cleaned = paragraphs.map(cleanParagraphText).filter(Boolean);
  return {
    id: `${bookId}-ch-${index + 1}`,
    index,
    title: cleanParagraphText(title) || `选卷 ${index + 1}`,
    paragraphs: cleaned,
    charCount: countChars(cleaned),
  };
}

function chunkParagraphsIntoVolumes(bookId: string, paragraphs: string[], baseTitle = '选卷'): EbookChapter[] {
  const cleaned = paragraphs.map(cleanParagraphText).filter(Boolean);
  if (cleaned.length === 0) return [];

  const chapters: EbookChapter[] = [];
  let buffer: string[] = [];
  let bufferChars = 0;

  for (const para of cleaned) {
    const willExceed = bufferChars + para.length > MAX_CHUNK_CHARS;
    if (buffer.length > 0 && (willExceed || bufferChars >= TARGET_CHUNK_CHARS)) {
      if (bufferChars >= MIN_CHUNK_CHARS || willExceed) {
        chapters.push(buildChapter(bookId, chapters.length, `${baseTitle} ${chapters.length + 1}`, buffer));
        buffer = [];
        bufferChars = 0;
      }
    }
    buffer.push(para);
    bufferChars += para.length;
  }

  if (buffer.length > 0) {
    // Avoid creating a tiny trailing volume if it can merge cleanly into the previous one
    if (chapters.length > 0 && bufferChars < 400 && chapters[chapters.length - 1].charCount < 5200) {
      const prev = chapters[chapters.length - 1];
      prev.paragraphs.push(...buffer);
      prev.charCount = countChars(prev.paragraphs);
    } else {
      chapters.push(buildChapter(bookId, chapters.length, `${baseTitle} ${chapters.length + 1}`, buffer));
    }
  }

  return chapters;
}

// ---------------------------------------------------------------------------
// Zero-dependency ZIP reader + DecompressionStream('deflate-raw')
// ---------------------------------------------------------------------------

function readZipCentralDirectory(bytes: Uint8Array): Map<string, ZipEntry> {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (bytes.length < 22) {
    throw new Error('EPUB 文件过小或已损坏，无法读取 ZIP 目录。');
  }

  const minOffset = Math.max(0, bytes.length - 65557);
  let eocdOffset = -1;
  for (let i = bytes.length - 22; i >= minOffset; i -= 1) {
    if (view.getUint32(i, true) === EOCD_SIGNATURE) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error('未找到 EPUB 的 ZIP 结束标记（EOCD），请确认文件完整未加密。');
  }

  const totalEntries = view.getUint16(eocdOffset + 10, true);
  const cdOffset = view.getUint32(eocdOffset + 16, true);
  if (totalEntries === 0xffff || cdOffset === 0xffffffff) {
    throw new Error('暂不支持超大 ZIP64 格式电子书，请转换为 TXT 或 Markdown 后导入。');
  }

  const entries = new Map<string, ZipEntry>();
  const utf8Decoder = new TextDecoder('utf-8');
  let pos = cdOffset;

  for (let i = 0; i < totalEntries; i += 1) {
    if (pos + 46 > bytes.length || view.getUint32(pos, true) !== CD_SIGNATURE) {
      break;
    }
    const method = view.getUint16(pos + 10, true);
    const compressedSize = view.getUint32(pos + 20, true);
    const uncompressedSize = view.getUint32(pos + 24, true);
    const fileNameLen = view.getUint16(pos + 28, true);
    const extraLen = view.getUint16(pos + 30, true);
    const commentLen = view.getUint16(pos + 32, true);
    const localHeaderOffset = view.getUint32(pos + 42, true);

    const nameBytes = bytes.subarray(pos + 46, pos + 46 + fileNameLen);
    const rawName = utf8Decoder.decode(nameBytes);
    const normalizedPath = normalizeZipPath(rawName);

    if (normalizedPath && !rawName.endsWith('/')) {
      entries.set(normalizedPath, {
        path: normalizedPath,
        method,
        compressedSize,
        uncompressedSize,
        localHeaderOffset,
      });
    }

    pos += 46 + fileNameLen + extraLen + commentLen;
  }

  return entries;
}

async function inflateRaw(data: Uint8Array): Promise<Uint8Array> {
  if (typeof DecompressionStream === 'undefined') {
    throw new Error('当前运行环境不支持 DecompressionStream，无法解压 EPUB。');
  }
  const copy = new Uint8Array(data.byteLength);
  copy.set(data);
  const stream = new ReadableStream<Uint8Array<ArrayBuffer>>({
    start(controller) {
      controller.enqueue(copy);
      controller.close();
    },
  }).pipeThrough(
    new DecompressionStream('deflate-raw') as unknown as TransformStream<
      Uint8Array<ArrayBuffer>,
      Uint8Array<ArrayBuffer>
    >,
  );
  const ab = await new Response(stream).arrayBuffer();
  return new Uint8Array(ab);
}

async function readZipEntryBytes(
  bytes: Uint8Array,
  entries: Map<string, ZipEntry>,
  targetPath: string,
): Promise<Uint8Array | null> {
  const normalized = normalizeZipPath(targetPath);
  let entry = entries.get(normalized);
  if (!entry) {
    const lower = normalized.toLowerCase();
    for (const [key, val] of entries.entries()) {
      if (key.toLowerCase() === lower) {
        entry = val;
        break;
      }
    }
  }
  if (!entry) return null;

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const lh = entry.localHeaderOffset;
  if (lh + 30 > bytes.length || view.getUint32(lh, true) !== LH_SIGNATURE) {
    throw new Error(`EPUB 内部文件头损坏：${entry.path}`);
  }
  const lhNameLen = view.getUint16(lh + 26, true);
  const lhExtraLen = view.getUint16(lh + 28, true);
  const dataStart = lh + 30 + lhNameLen + lhExtraLen;
  const dataEnd = dataStart + entry.compressedSize;
  if (dataEnd > bytes.length) {
    throw new Error(`EPUB 内部文件截断：${entry.path}`);
  }

  const payload = bytes.subarray(dataStart, dataEnd);
  if (entry.method === 0) {
    const out = new Uint8Array(payload.byteLength);
    out.set(payload);
    return out;
  }
  if (entry.method === 8) {
    try {
      return await inflateRaw(payload);
    } catch {
      throw new Error(`解压 EPUB 条目失败（${entry.path}），文件可能已损坏。`);
    }
  }
  throw new Error(`EPUB 使用了不支持的压缩算法（method ${entry.method}），建议转为 TXT/MD 导入。`);
}

// ---------------------------------------------------------------------------
// XML / HTML extraction (DOMParser in browser + regex fallback in Node)
// ---------------------------------------------------------------------------

function extractXmlTagText(xml: string, tagPattern: string): string {
  const re = new RegExp(`<${tagPattern}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagPattern}>`, 'i');
  const match = xml.match(re);
  if (!match) return '';
  return cleanParagraphText(decodeHtmlEntities(match[1].replace(/<[^>]+>/g, ' ')));
}

function extractXmlAttr(tag: string, attrName: string): string {
  const re = new RegExp(`\\b${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
  const match = tag.match(re);
  return match ? decodeHtmlEntities(match[1] ?? match[2] ?? '') : '';
}

function extractXmlAttributesAll(xml: string, tagName: string): string[] {
  const re = new RegExp(`<${tagName}\\b[^>]*>`, 'gi');
  return xml.match(re) ?? [];
}

function parseTocNcxTitles(xml: string, ncxPath: string): Map<string, string> {
  const map = new Map<string, string>();
  const navPointRe = /<navPoint\b[^>]*>([\s\S]*?)<\/navPoint>/gi;
  let match: RegExpExecArray | null;
  while ((match = navPointRe.exec(xml)) !== null) {
    const block = match[1];
    const label = extractXmlTagText(block, '(?:[\\w-]+:)?text');
    const contentMatch = block.match(/<(?:[\w-]+:)?content\b[^>]*>/i);
    if (!label || !contentMatch) continue;
    const src = extractXmlAttr(contentMatch[0], 'src');
    if (!src) continue;
    const resolved = resolveZipPath(ncxPath, src);
    if (!map.has(resolved)) {
      map.set(resolved, label);
    }
  }
  return map;
}

function parseNavXhtmlTitles(xhtml: string, navPath: string): Map<string, string> {
  const map = new Map<string, string>();
  let scope = xhtml;
  const navMatch =
    xhtml.match(/<nav\b[^>]*epub:type\s*=\s*["']toc["'][^>]*>([\s\S]*?)<\/nav>/i) ??
    xhtml.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i);
  if (navMatch) scope = navMatch[1];

  const anchorRe = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let match: RegExpExecArray | null;
  while ((match = anchorRe.exec(scope)) !== null) {
    const href = extractXmlAttr(`<a ${match[1]}>`, 'href');
    const text = cleanParagraphText(decodeHtmlEntities(match[2].replace(/<[^>]+>/g, ' ')));
    if (!href || !text) continue;
    const resolved = resolveZipPath(navPath, href);
    if (!map.has(resolved)) {
      map.set(resolved, text);
    }
  }
  return map;
}

function extractParagraphsFromHtmlFallback(rawHtml: string): {
  title: string;
  author: string;
  paragraphs: string[];
} {
  const title = extractXmlTagText(rawHtml, 'title');
  let author = '';
  const metaMatches = extractXmlAttributesAll(rawHtml, 'meta');
  for (const tag of metaMatches) {
    if (/author/i.test(extractXmlAttr(tag, 'name'))) {
      author = cleanParagraphText(extractXmlAttr(tag, 'content'));
      if (author) break;
    }
  }

  let body = rawHtml;
  const bodyMatch = rawHtml.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  if (bodyMatch) body = bodyMatch[1];

  body = body
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg|noscript|head)\b[^>]*>[\s\S]*?<\/\1>/gi, '');

  const paragraphs: string[] = [];
  const blockRe = /<(h[1-6]|p|li|blockquote|dt|dd|pre)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let match: RegExpExecArray | null;
  while ((match = blockRe.exec(body)) !== null) {
    const inner = match[2].replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '');
    const text = cleanParagraphText(decodeHtmlEntities(inner));
    if (text) paragraphs.push(text);
  }

  if (paragraphs.length === 0) {
    const stripped = decodeHtmlEntities(
      body.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(?:div|section|article|tr)>/gi, '\n').replace(/<[^>]+>/g, ''),
    );
    stripped
      .split(/\n+/)
      .map(cleanParagraphText)
      .filter(Boolean)
      .forEach((line) => paragraphs.push(line));
  }

  const headingMatch = body.match(/<h[1-3]\b[^>]*>([\s\S]*?)<\/h[1-3]>/i);
  const headingTitle = headingMatch
    ? cleanParagraphText(decodeHtmlEntities(headingMatch[1].replace(/<[^>]+>/g, ' ')))
    : '';

  return { title: headingTitle || title, author, paragraphs };
}

function extractParagraphsFromHtml(rawHtml: string): {
  title: string;
  author: string;
  paragraphs: string[];
} {
  if (typeof DOMParser === 'undefined') {
    return extractParagraphsFromHtmlFallback(rawHtml);
  }

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHtml, 'text/html');
    doc.querySelectorAll('script, style, svg, noscript, iframe, template').forEach((el) => el.remove());

    const metaAuthor = doc.querySelector('meta[name="author" i]')?.getAttribute('content') ?? '';
    const docTitle = cleanParagraphText(doc.querySelector('title')?.textContent ?? '');
    const firstHeading = cleanParagraphText(doc.querySelector('h1, h2, h3')?.textContent ?? '');

    const root = doc.body ?? doc.documentElement;
    const paragraphs: string[] = [];
    const blockElements = root.querySelectorAll('h1, h2, h3, h4, h5, h6, p, li, blockquote, dt, dd, pre');

    blockElements.forEach((el) => {
      // Skip nested paragraph inside blockquote/li if outer already yields clean content?
      // Better: skip outer container if it directly contains child p/li/blockquote blocks.
      if (el.querySelector('p, li, blockquote')) return;
      const text = cleanParagraphText(el.textContent ?? '');
      if (text) paragraphs.push(text);
    });

    if (paragraphs.length === 0) {
      const fallbackText = root.textContent ?? '';
      fallbackText
        .split(/\n+/)
        .map(cleanParagraphText)
        .filter(Boolean)
        .forEach((p) => paragraphs.push(p));
    }

    return {
      title: firstHeading || docTitle,
      author: cleanParagraphText(metaAuthor),
      paragraphs,
    };
  } catch {
    return extractParagraphsFromHtmlFallback(rawHtml);
  }
}

// ---------------------------------------------------------------------------
// EPUB parser
// ---------------------------------------------------------------------------

function isLikelyCopyrightPage(title: string, charCount: number, paragraphs: string[]): boolean {
  if (charCount < 15) return true;
  if (BOILERPLATE_TITLE_RE.test(title.trim()) && charCount < 500) return true;
  if (charCount < 220) {
    const joined = paragraphs.join(' ');
    const signals = ['isbn', '版权所有', 'all rights reserved', 'copyright ©', '出版社', '版次', 'cip', '印刷'];
    const hits = signals.filter((s) => joined.toLowerCase().includes(s)).length;
    if (hits >= 2) return true;
  }
  return false;
}

async function parseEpubBuffer(
  buffer: ArrayBuffer,
  fileName: string,
  fileSize: number,
): Promise<ParsedEbook> {
  const bytes = new Uint8Array(buffer);
  const entries = readZipCentralDirectory(bytes);

  const containerBytes = await readZipEntryBytes(bytes, entries, 'META-INF/container.xml');
  if (!containerBytes) {
    throw new Error('未在 EPUB 中找到 META-INF/container.xml，请确认文件为标准 EPUB 格式。');
  }
  const containerXml = decodeTextBytes(containerBytes);
  const rootfileTags = extractXmlAttributesAll(containerXml, 'rootfile');
  const opfPathRaw = rootfileTags
    .map((tag) => extractXmlAttr(tag, 'full-path'))
    .find((p) => Boolean(p));
  if (!opfPathRaw) {
    throw new Error('EPUB container.xml 缺少有效的 OPF 入口路径。');
  }
  const opfPath = normalizeZipPath(opfPathRaw);
  const opfBytes = await readZipEntryBytes(bytes, entries, opfPath);
  if (!opfBytes) {
    throw new Error(`未找到 EPUB 内容清单文件：${opfPath}`);
  }
  const opfXml = decodeTextBytes(opfBytes);

  // Extract metadata
  const rawTitle = extractXmlTagText(opfXml, '(?:dc:)?title');
  const authorMatches = Array.from(
    opfXml.matchAll(/<(?:dc:)?creator(?:\s[^>]*)?>([\s\S]*?)<\/(?:dc:)?creator>/gi),
  )
    .map((m) => cleanParagraphText(decodeHtmlEntities(m[1].replace(/<[^>]+>/g, ' '))))
    .filter(Boolean);

  const bookTitle = rawTitle || stripExtension(fileName);
  const author = authorMatches.join('、') || '未知作者';

  // Parse manifest
  interface ManifestItem {
    id: string;
    href: string;
    mediaType: string;
    properties: string;
    resolvedPath: string;
  }
  const manifest = new Map<string, ManifestItem>();
  let navItem: ManifestItem | null = null;
  let ncxItem: ManifestItem | null = null;

  for (const tag of extractXmlAttributesAll(opfXml, 'item')) {
    const id = extractXmlAttr(tag, 'id');
    const href = extractXmlAttr(tag, 'href');
    const mediaType = extractXmlAttr(tag, 'media-type').toLowerCase();
    const properties = extractXmlAttr(tag, 'properties').toLowerCase();
    if (!id || !href) continue;
    const item: ManifestItem = {
      id,
      href,
      mediaType,
      properties,
      resolvedPath: resolveZipPath(opfPath, href),
    };
    manifest.set(id, item);
    if (!navItem && properties.split(/\s+/).includes('nav')) navItem = item;
    if (!ncxItem && (mediaType === 'application/x-dtbncx+xml' || href.toLowerCase().endsWith('.ncx'))) {
      ncxItem = item;
    }
  }

  // Spine toc attribute override for NCX
  const spineOpenTag = opfXml.match(/<spine\b[^>]*>/i)?.[0] ?? '';
  const tocAttrId = extractXmlAttr(spineOpenTag, 'toc');
  if (tocAttrId && manifest.has(tocAttrId)) {
    ncxItem = manifest.get(tocAttrId)!;
  }

  // Build chapter title map from EPUB3 nav.xhtml or EPUB2 toc.ncx
  const tocTitles = new Map<string, string>();
  if (navItem) {
    const navBytes = await readZipEntryBytes(bytes, entries, navItem.resolvedPath);
    if (navBytes) {
      const navMap = parseNavXhtmlTitles(decodeTextBytes(navBytes), navItem.resolvedPath);
      navMap.forEach((v, k) => tocTitles.set(k, v));
    }
  }
  if (tocTitles.size === 0 && ncxItem) {
    const ncxBytes = await readZipEntryBytes(bytes, entries, ncxItem.resolvedPath);
    if (ncxBytes) {
      const ncxMap = parseTocNcxTitles(decodeTextBytes(ncxBytes), ncxItem.resolvedPath);
      ncxMap.forEach((v, k) => tocTitles.set(k, v));
    }
  }

  // Read spine order
  const spineItems: ManifestItem[] = [];
  for (const tag of extractXmlAttributesAll(opfXml, 'itemref')) {
    const idref = extractXmlAttr(tag, 'idref');
    const item = idref ? manifest.get(idref) : undefined;
    if (!item) continue;
    if (navItem && item.id === navItem.id) continue;
    const isHtmlLike =
      item.mediaType.includes('xhtml') ||
      item.mediaType.includes('html') ||
      /\.(xhtml|html|htm|xml)$/i.test(item.href);
    if (isHtmlLike) spineItems.push(item);
  }

  if (spineItems.length === 0) {
    throw new Error('EPUB 中未找到可阅读的章节文件。');
  }

  const bookId = genId('ebook');
  const rawChapters: { title: string; paragraphs: string[]; charCount: number }[] = [];

  for (const item of spineItems) {
    const contentBytes = await readZipEntryBytes(bytes, entries, item.resolvedPath);
    if (!contentBytes) continue;
    const html = decodeTextBytes(contentBytes);
    const extracted = extractParagraphsFromHtml(html);
    if (extracted.paragraphs.length === 0) continue;

    let title = tocTitles.get(item.resolvedPath) ?? '';
    if (!title) {
      const baseName = item.resolvedPath.split('/').pop()?.toLowerCase();
      if (baseName) {
        for (const [k, v] of tocTitles.entries()) {
          if (k.split('/').pop()?.toLowerCase() === baseName) {
            title = v;
            break;
          }
        }
      }
    }
    if (!title) {
      title = extracted.title || `第 ${rawChapters.length + 1} 章`;
    }

    // Avoid duplicating exact title as the first short paragraph
    const paragraphs = [...extracted.paragraphs];
    if (
      paragraphs.length > 1 &&
      paragraphs[0].length <= 80 &&
      cleanParagraphText(paragraphs[0]) === cleanParagraphText(title)
    ) {
      paragraphs.shift();
    }

    const charCount = countChars(paragraphs);
    rawChapters.push({ title, paragraphs, charCount });
  }

  const filtered = rawChapters.filter((ch) => !isLikelyCopyrightPage(ch.title, ch.charCount, ch.paragraphs));
  const finalSource = filtered.length > 0 ? filtered : rawChapters;
  const chapters = finalSource.map((ch, idx) => buildChapter(bookId, idx, ch.title, ch.paragraphs));

  if (chapters.length === 0) {
    throw new Error('未能从该 EPUB 中提取到有效正文段落，可能为纯图片扫描版电子书。');
  }

  return {
    id: bookId,
    title: bookTitle,
    author,
    format: 'epub',
    fileName,
    fileSize,
    totalChars: chapters.reduce((sum, ch) => sum + ch.charCount, 0),
    chapters,
    uploadedAt: Date.now(),
  };
}

// ---------------------------------------------------------------------------
// TXT / MD parser
// ---------------------------------------------------------------------------

function matchChapterHeading(line: string, isMarkdown: boolean): string | null {
  const trimmed = line.trim();
  if (!trimmed || trimmed.length > 80) return null;

  // Markdown heading always wins
  const mdMatch = trimmed.match(/^#{1,2}\s+(.+)$/);
  if (mdMatch) {
    return cleanParagraphText(mdMatch[1].replace(/\s+#+$/, ''));
  }

  if (isMarkdown && /^#{3,}\s+/.test(trimmed)) {
    return null;
  }

  // Avoid mistaking full prose sentences ending with period/comma as headings
  if (/[。；，,;]$/.test(trimmed)) return null;

  for (let i = 1; i < CHAPTER_HEADING_RES.length; i += 1) {
    if (CHAPTER_HEADING_RES[i].test(trimmed)) {
      return cleanParagraphText(trimmed);
    }
  }
  return null;
}

function cleanMarkdownLine(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^>\s*/, '')
    .trim();
}

function linesToParagraphs(lines: string[], isMarkdown: boolean, linePerParagraph: boolean): string[] {
  const paragraphs: string[] = [];
  let buffer: string[] = [];

  const flush = () => {
    if (buffer.length === 0) return;
    const joined = buffer.reduce((acc, cur) => {
      if (!acc) return cur;
      const prevChar = acc[acc.length - 1];
      const nextChar = cur[0];
      const bothCjk = /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(prevChar) &&
        /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(nextChar);
      return bothCjk ? `${acc}${cur}` : `${acc} ${cur}`;
    }, '');
    const finalText = cleanParagraphText(isMarkdown ? cleanMarkdownLine(joined) : joined);
    if (finalText) paragraphs.push(finalText);
    buffer = [];
  };

  for (const raw of lines) {
    const trimmed = raw.replace(/\u3000/g, ' ').trim();
    if (!trimmed) {
      flush();
      continue;
    }
    if (linePerParagraph) {
      buffer.push(trimmed);
      flush();
    } else if (/^#{3,}\s+/.test(trimmed) && isMarkdown) {
      flush();
      paragraphs.push(cleanParagraphText(trimmed.replace(/^#{3,}\s+/, '')));
    } else {
      buffer.push(trimmed);
    }
  }
  flush();
  return paragraphs;
}

function parsePlainTextBuffer(
  buffer: ArrayBuffer,
  fileName: string,
  fileSize: number,
  format: 'txt' | 'md',
): ParsedEbook {
  const bytes = new Uint8Array(buffer);
  const rawText = decodeTextBytes(bytes).replace(/\r\n/g, '\n').replace(/\r/g, '\n').replace(/\0/g, '');
  const lines = rawText.split('\n');
  const isMarkdown = format === 'md';

  // Detect metadata hints in opening lines
  let detectedTitle = '';
  let detectedAuthor = '';
  for (let i = 0; i < Math.min(12, lines.length); i += 1) {
    const line = lines[i].trim();
    if (!detectedTitle) {
      const m = line.match(/^(?:书名|标题|title)\s*[:：]\s*(.+)$/i);
      if (m && m[1].trim().length <= 60) detectedTitle = m[1].trim();
    }
    if (!detectedAuthor) {
      const m = line.match(/^(?:作者|著|author)\s*[:：]\s*(.+)$/i);
      if (m && m[1].trim().length <= 40) detectedAuthor = m[1].trim();
    }
  }

  // Decide whether single newline separates paragraphs (typical for Chinese TXT ebooks)
  const nonEmptyCount = lines.filter((l) => l.trim().length > 0).length;
  const blankCount = lines.length - nonEmptyCount;
  const sample = rawText.slice(0, 4000);
  const cjkCount = (sample.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const cjkRatio = sample.length > 0 ? cjkCount / sample.length : 0;
  const linePerParagraph = !isMarkdown && nonEmptyCount > 0 && blankCount / lines.length < 0.12 && cjkRatio > 0.2;

  const bookId = genId('ebook');
  const sections: { title: string; lines: string[] }[] = [];
  let currentTitle = '开篇';
  let currentLines: string[] = [];
  let headingCount = 0;

  for (const line of lines) {
    const heading = matchChapterHeading(line, isMarkdown);
    if (heading) {
      headingCount += 1;
      if (currentLines.some((l) => l.trim().length > 0)) {
        sections.push({ title: currentTitle, lines: currentLines });
      }
      currentTitle = heading;
      currentLines = [];
    } else {
      currentLines.push(line);
    }
  }
  if (currentLines.some((l) => l.trim().length > 0)) {
    sections.push({ title: currentTitle, lines: currentLines });
  }

  let chapters: EbookChapter[] = [];
  if (headingCount >= 1) {
    chapters = sections
      .map((sec) => ({
        title: sec.title,
        paragraphs: linesToParagraphs(sec.lines, isMarkdown, linePerParagraph),
      }))
      .filter((sec) => sec.paragraphs.length > 0)
      .map((sec, idx) => buildChapter(bookId, idx, sec.title, sec.paragraphs));
  }

  // If no headings found, or single massive chapter (> 5000 chars), split into balanced volumes
  if (chapters.length === 0) {
    const allParas = linesToParagraphs(lines, isMarkdown, linePerParagraph);
    chapters = chunkParagraphsIntoVolumes(bookId, allParas, '选卷');
  } else if (chapters.length === 1 && chapters[0].charCount > 5000) {
    chapters = chunkParagraphsIntoVolumes(bookId, chapters[0].paragraphs, '选卷');
  }

  if (chapters.length === 0) {
    throw new Error('文件中未检测到有效正文内容，请确认不是空白文件。');
  }

  return {
    id: bookId,
    title: detectedTitle || stripExtension(fileName),
    author: detectedAuthor || '未知作者',
    format,
    fileName,
    fileSize,
    totalChars: chapters.reduce((sum, ch) => sum + ch.charCount, 0),
    chapters,
    uploadedAt: Date.now(),
  };
}

// ---------------------------------------------------------------------------
// HTML / HTM parser
// ---------------------------------------------------------------------------

function parseHtmlBuffer(
  buffer: ArrayBuffer,
  fileName: string,
  fileSize: number,
): ParsedEbook {
  const bytes = new Uint8Array(buffer);
  const rawHtml = decodeTextBytes(bytes);
  const bookId = genId('ebook');

  let docTitle = '';
  let docAuthor = '';
  const sections: { title: string; paragraphs: string[] }[] = [];

  if (typeof DOMParser !== 'undefined') {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHtml, 'text/html');
    doc.querySelectorAll('script, style, svg, noscript, iframe, template').forEach((el) => el.remove());

    docTitle = cleanParagraphText(doc.querySelector('title')?.textContent ?? '');
    docAuthor = cleanParagraphText(doc.querySelector('meta[name="author" i]')?.getAttribute('content') ?? '');

    const root = doc.body ?? doc.documentElement;
    const nodes = root.querySelectorAll('h1, h2, h3, h4, p, li, blockquote, dt, dd, pre');

    let curTitle = docTitle || '正文';
    let curParas: string[] = [];

    nodes.forEach((el) => {
      const tag = el.tagName.toLowerCase();
      if (tag === 'h1' || tag === 'h2') {
        const headingText = cleanParagraphText(el.textContent ?? '');
        if (!headingText) return;
        if (curParas.length > 0) {
          sections.push({ title: curTitle, paragraphs: curParas });
          curParas = [];
        }
        curTitle = headingText;
      } else {
        if (el.querySelector('p, li, blockquote')) return;
        const text = cleanParagraphText(el.textContent ?? '');
        if (text) curParas.push(text);
      }
    });
    if (curParas.length > 0) {
      sections.push({ title: curTitle, paragraphs: curParas });
    }
  } else {
    const fallback = extractParagraphsFromHtmlFallback(rawHtml);
    docTitle = extractXmlTagText(rawHtml, 'title') || fallback.title;
    docAuthor = fallback.author;
    const cleanedHtml = rawHtml
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<(script|style|svg|noscript|head)\b[^>]*>[\s\S]*?<\/\1>/gi, '');

    const tokenRe = /<(h1|h2|h3|h4|p|li|blockquote|dt|dd|pre)\b[^>]*>([\s\S]*?)<\/\1>/gi;
    let curTitle = docTitle || '正文';
    let curParas: string[] = [];
    let match: RegExpExecArray | null;
    while ((match = tokenRe.exec(cleanedHtml)) !== null) {
      const tag = match[1].toLowerCase();
      const text = cleanParagraphText(
        decodeHtmlEntities(match[2].replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')),
      );
      if (!text) continue;
      if (tag === 'h1' || tag === 'h2') {
        if (curParas.length > 0) {
          sections.push({ title: curTitle, paragraphs: curParas });
          curParas = [];
        }
        curTitle = text;
      } else {
        curParas.push(text);
      }
    }
    if (curParas.length > 0) {
      sections.push({ title: curTitle, paragraphs: curParas });
    } else if (fallback.paragraphs.length > 0) {
      sections.push({ title: curTitle, paragraphs: fallback.paragraphs });
    }
  }

  let chapters = sections
    .filter((sec) => sec.paragraphs.length > 0)
    .map((sec, idx) => buildChapter(bookId, idx, sec.title, sec.paragraphs));

  if (chapters.length === 1 && chapters[0].charCount > 5000) {
    chapters = chunkParagraphsIntoVolumes(bookId, chapters[0].paragraphs, '选卷');
  }

  if (chapters.length === 0) {
    throw new Error('未能从该 HTML 文件中提取到有效正文内容。');
  }

  return {
    id: bookId,
    title: docTitle || stripExtension(fileName),
    author: docAuthor || '未知作者',
    format: 'html',
    fileName,
    fileSize,
    totalChars: chapters.reduce((sum, ch) => sum + ch.charCount, 0),
    chapters,
    uploadedAt: Date.now(),
  };
}

// ---------------------------------------------------------------------------
// Public parsing entry points
// ---------------------------------------------------------------------------

export async function parseEbookBuffer(
  buffer: ArrayBuffer,
  fileName: string,
  fileSize = buffer.byteLength,
): Promise<ParsedEbook> {
  const ext = getFileExtension(fileName);
  if (ext === 'pdf') {
    throw new Error('目前暂不支持直接解析 .pdf 文件（支持 EPUB / TXT / MD / HTML）。建议先将 PDF 转为 EPUB 或 TXT，或复制目标段落使用「扩展自选经典」粘贴精读。');
  }
  if (ext === 'epub') {
    return parseEpubBuffer(buffer, fileName, fileSize);
  }
  if (ext === 'txt') {
    return parsePlainTextBuffer(buffer, fileName, fileSize, 'txt');
  }
  if (ext === 'md' || ext === 'markdown') {
    return parsePlainTextBuffer(buffer, fileName, fileSize, 'md');
  }
  if (ext === 'html' || ext === 'htm') {
    return parseHtmlBuffer(buffer, fileName, fileSize);
  }
  throw new Error(`暂不支持 .${ext || '未知'} 格式。目前支持：.epub、.txt、.md、.html / .htm。`);
}

export async function parseEbookFile(file: File): Promise<ParsedEbook> {
  const ext = getFileExtension(file.name);
  if (ext === 'pdf') {
    throw new Error('目前暂不支持直接解析 .pdf 文件（支持 EPUB / TXT / MD / HTML）。建议先将 PDF 转为 EPUB 或 TXT，或复制目标段落使用「扩展自选经典」粘贴精读。');
  }
  const buffer = await file.arrayBuffer();
  return parseEbookBuffer(buffer, file.name, file.size);
}

// ---------------------------------------------------------------------------
// IndexedDB local bookshelf (sophia_ebooks_idb_v1)
// ---------------------------------------------------------------------------

function openEbookDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('当前浏览器环境不支持 IndexedDB 本地书架存储。'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('打开本地电子书架失败。'));
  });
}

export async function listEbooks(): Promise<ParsedEbook[]> {
  if (typeof indexedDB === 'undefined') return [];
  const db = await openEbookDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();
    req.onsuccess = () => {
      const books = (Array.isArray(req.result) ? req.result : []) as ParsedEbook[];
      books.sort((a, b) => (b.uploadedAt ?? 0) - (a.uploadedAt ?? 0));
      resolve(books);
    };
    req.onerror = () => reject(req.error ?? new Error('读取本地电子书架失败。'));
    tx.oncomplete = () => db.close();
  });
}

export async function saveEbook(book: ParsedEbook): Promise<void> {
  const db = await openEbookDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(book);
    req.onerror = () => reject(req.error ?? new Error('保存电子书到本地书架失败。'));
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('保存电子书事务失败。'));
    };
  });
}

export async function deleteEbook(id: string): Promise<void> {
  const db = await openEbookDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.delete(id);
    req.onerror = () => reject(req.error ?? new Error('删除本地电子书失败。'));
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('删除电子书事务失败。'));
    };
  });
}
