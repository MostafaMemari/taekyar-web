import type { Prisma } from "@prisma/client";

const MAX_QUERY_LENGTH = 80;
const MAX_QUERY_TERMS = 6;

export function normalizeBlogQuery(value: string | null | undefined): string {
  if (!value) return "";
  return value.replace(/[\s\u200c]+/g, " ").trim().slice(0, MAX_QUERY_LENGTH).trim();
}

function termVariants(term: string): string[] {
  const normalized = term.replaceAll("\u200c", " ")
    .replaceAll("ي", "ی")
    .replaceAll("ك", "ک")
    .replaceAll("ة", "ه")
    .replaceAll("ؤ", "و");
  return [...new Set([term, normalized, normalized.replaceAll(" ", "")])].filter(Boolean);
}

function termWhere(term: string): Prisma.PostWhereInput {
  return {
    OR: termVariants(term).flatMap((variant) => [
      { title: { contains: variant, mode: "insensitive" as const } },
      { excerpt: { contains: variant, mode: "insensitive" as const } },
      { slug: { contains: variant, mode: "insensitive" as const } },
      { categories: { some: { name: { contains: variant, mode: "insensitive" as const } } } },
      { tags: { some: { name: { contains: variant, mode: "insensitive" as const } } } },
    ]),
  };
}

export function blogSearchWhere(query: string): Prisma.PostWhereInput | undefined {
  const terms = normalizeBlogQuery(query)
    .split(/[\s\u200c]+/)
    .filter(Boolean)
    .slice(0, MAX_QUERY_TERMS);
  if (terms.length === 0) return undefined;
  return { AND: terms.map(termWhere) };
}

export function resolveArchivePage(value: string | null | undefined): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

export interface ArchiveHrefParams {
  query?: string;
  category?: string | null;
  page?: number;
}

export function buildArchiveHref(basePath: string, params: ArchiveHrefParams = {}): string {
  const search = new URLSearchParams();
  const query = normalizeBlogQuery(params.query);
  if (query) search.set("q", query);
  if (params.category) search.set("category", params.category);
  if (params.page && params.page > 1) search.set("page", String(params.page));
  const serialized = search.toString();
  return serialized ? `${basePath}?${serialized}` : basePath;
}
