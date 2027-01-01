import { normalizeMediaKey, r2PublicUrl } from "@/lib/media/r2-url";
import { normalizePersianText } from "@/lib/text/normalize";

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

export function headingId(index: number): string {
  return `heading-${index}`;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(value: string): string {
  return escapeHtml(value).replaceAll("'", "&#39;");
}

interface LegacyBlock {
  type: string;
  level?: number;
  ordered?: boolean;
  text?: string;
  items?: unknown;
  src?: string;
  alt?: string;
  caption?: string | null;
}

function legacyBlockToHtml(block: LegacyBlock): string {
  const text = normalizePersianText(String(block.text ?? "")).trim();

  switch (block.type) {
    case "paragraph":
      return text ? `<p>${escapeHtml(text)}</p>` : "";
    case "heading": {
      const level =
        typeof block.level === "number"
          ? Math.min(Math.max(Math.round(block.level), 1), 4)
          : 2;
      return text ? `<h${level}>${escapeHtml(text)}</h${level}>` : "";
    }
    case "list": {
      const items = (Array.isArray(block.items) ? block.items : [])
        .map((item) => normalizePersianText(String(item)).trim())
        .filter(Boolean);
      if (items.length === 0) return "";
      const tag = block.ordered ? "ol" : "ul";
      return `<${tag}>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</${tag}>`;
    }
    case "quote":
      return text ? `<blockquote><p>${escapeHtml(text)}</p></blockquote>` : "";
    case "tip":
      return text
        ? `<aside class="coach-tip"><span class="coach-tip-label">نکته مربی</span><p>${escapeHtml(text)}</p></aside>`
        : "";
    case "warning":
      return text
        ? `<aside class="important-note"><span class="important-note-label">نکته مهم</span><p>${escapeHtml(text)}</p></aside>`
        : "";
    case "divider":
      return "<hr>";
    case "image": {
      const src = String(block.src ?? "").trim();
      if (!src) return "";
      const alt = escapeAttr(normalizePersianText(String(block.alt ?? "")));
      const caption = normalizePersianText(String(block.caption ?? "")).trim();
      return `<figure><img src="${escapeAttr(r2PublicUrl(src))}" alt="${alt}" loading="lazy" decoding="async" />${
        caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ""
      }</figure>`;
    }
    default:
      return "";
  }
}

export function legacyBlocksToHtml(blocks: LegacyBlock[]): string {
  return blocks.map(legacyBlockToHtml).filter(Boolean).join("\n");
}

function rewriteImageSources(
  html: string,
  resolve: (src: string) => string,
): string {
  return html.replace(
    /(<img\b[^>]*\ssrc\s*=\s*)("([^"]*)"|'([^']*)')/gi,
    (match, prefix: string, _quoted: string, double?: string, single?: string) => {
      const src = (double ?? single ?? "").trim();
      if (!src) return match;
      const quote = double !== undefined ? '"' : "'";
      return `${prefix}${quote}${escapeAttr(resolve(src))}${quote}`;
    },
  );
}

export function normalizeMediaUrlsForStorage(html: string): string {
  return rewriteImageSources(html, (src) => normalizeMediaKey(src));
}

export function parsePostHtml(value: unknown): string {
  if (typeof value === "string") {
    return rewriteImageSources(normalizePersianText(value), (src) =>
      r2PublicUrl(src),
    );
  }
  if (Array.isArray(value)) return legacyBlocksToHtml(value as LegacyBlock[]);
  return "";
}

export function injectHeadingIds(html: string): string {
  let index = 0;
  return html.replace(/<h([1-4])(\s[^>]*)?>/g, (match, level: string, attrs = "") => {
    const id = headingId(index++);
    const cleanAttrs = attrs.replace(/\sid\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/i, "");
    return `<h${level}${cleanAttrs} id="${id}">`;
  });
}

function decodeHeadingText(value: string): string {
  return normalizePersianText(value)
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&zwnj;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/\s+/g, " ")
    .trim();
}

export function getHeadings(html: string): TocItem[] {
  const items: TocItem[] = [];
  const pattern = /<h([1-4])[^>]*>(.*?)<\/h\1>/g;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = pattern.exec(html)) !== null) {
    const id = headingId(index++);
    const text = decodeHeadingText(match[2]);
    if (text) items.push({ id, text, level: Number(match[1]) });
  }

  return items;
}

export function sanitizePostHtml(html: string): string {
  return rewriteImageSources(
    normalizePersianText(
      html
    .replaceAll(/<(script|style|iframe|form|object|embed|link|meta|base)[\s\S]*?<\/\1>/gi, "")
    .replaceAll(/<(script|style|iframe|form|object|embed|link|meta|base|input|button)[^>]*\/?>/gi, "")
    .replaceAll(/\son\w+\s*=\s*(".*?"|'.*?'|[^\s>]+)/gi, "")
    .replaceAll(/\sstyle\s*=\s*(".*?"|'.*?'|[^\s>]+)/gi, "")
    .replaceAll(/(href|src)\s*=\s*("|')\s*(javascript|data:text\/html|vbscript):[^"']*\2/gi, '$1="#"')
      .replace(/&zwnj;/gi, " "),
    ),
    (src) => r2PublicUrl(src),
  );
}

export function htmlToPlainText(html: string): string {
  return normalizePersianText(html)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}
