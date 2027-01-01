import { unstable_cache, updateTag } from "next/cache";
import { cache } from "react";

export const CACHE_TAGS = {
  blog: "blog",
  posts: "posts",
  categories: "categories",
  tags: "tags",
  comments: "comments",
  pages: "pages",
  faqs: "faqs",
  menus: "menus",
  siteSettings: "site-settings",
  techniques: "techniques",
  techniqueFamilies: "technique-families",
  belts: "belts",
  search: "search",
  sitemap: "sitemap",
} as const;

const DATE_MARKER = "__taekyarDate";
const UNDEFINED_MARKER = "__taekyarUndefined";

function encodeValue(value: unknown): unknown {
  if (value instanceof Date) return { [DATE_MARKER]: value.toISOString() };
  if (value === undefined) return { [UNDEFINED_MARKER]: true };
  if (Array.isArray(value)) return value.map(encodeValue);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, encodeValue(entry)]),
    );
  }
  return value;
}

function decodeValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(decodeValue);
  if (value && typeof value === "object") {
    const entries = Object.entries(value);
    if (entries.length === 1 && entries[0][0] === DATE_MARKER) {
      return new Date(String(entries[0][1]));
    }
    if (entries.length === 1 && entries[0][0] === UNDEFINED_MARKER) {
      return undefined;
    }
    return Object.fromEntries(
      entries.map(([key, entry]) => [key, decodeValue(entry)]),
    );
  }
  return value;
}

interface CachedPublicDataOptions<Args extends unknown[], Result> {
  tags: string[];
  revalidate?: number;
  fallback?: Result | ((...args: Args) => Result);
}

export function cachedPublicData<Args extends unknown[], Result>(
  key: string,
  loader: (...args: Args) => Promise<Result>,
  options: CachedPublicDataOptions<Args, Result>,
): (...args: Args) => Promise<Result> {
  const cachedLoader = unstable_cache(
    async (...args: Args) => encodeValue(await loader(...args)),
    [key],
    {
      tags: [...new Set(options.tags)],
      revalidate: options.revalidate ?? 3600,
    },
  );

  return cache(async (...args: Args): Promise<Result> => {
    try {
      return decodeValue(await cachedLoader(...args)) as Result;
    } catch (error) {
      if (!("fallback" in options)) throw error;
      return typeof options.fallback === "function"
        ? (options.fallback as (...args: Args) => Result)(...args)
        : (options.fallback as Result);
    }
  });
}

export function updateCacheTags(...tags: string[]) {
  for (const tag of new Set(tags.filter(Boolean))) updateTag(tag);
}
