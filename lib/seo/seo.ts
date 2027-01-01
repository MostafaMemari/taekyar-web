import type { Metadata } from "next";

import { getSiteSettings } from "@/lib/site/site-settings";
import { r2PublicUrl } from "@/lib/media/r2-url";
import { composeRobotsTags, parseRobotsUiState } from "@/lib/seo/seo-robots";

export interface SeoOverrides {
  seoTitle?: string | null;
  seoDescription?: string | null;
  keywords?: string | null;
  canonical?: string | null;
  robotsTags?: string | null;
}

export interface ResolvedSeo {
  title: string;
  description: string | null;
  keywords: string | null;
  canonical: string;
  robots: RobotsDirectives | null;
}

export interface RobotsDirectives {
  index?: boolean;
  follow?: boolean;
  noarchive?: boolean;
  nosnippet?: boolean;
  noimageindex?: boolean;
  nocache?: boolean;
  notranslate?: boolean;
  indexifembedded?: boolean;
  nositelinkssearchbox?: boolean;
  "max-image-preview"?: "none" | "standard" | "large";
  "max-snippet"?: number;
  "max-video-preview"?: number | string;
}

export function parseRobotsTags(value: string | null | undefined): RobotsDirectives | null {
  if (!value) return null;

  const state = parseRobotsUiState(value);
  const tags = composeRobotsTags(state);
  if (!tags) return null;

  const directives: RobotsDirectives = {};
  for (const entry of tags.split(",")) {
    const [key, rawValue] = entry.split(":");
    if (key === "index") directives.index = true;
    else if (key === "noindex") directives.index = false;
    else if (key === "follow") directives.follow = true;
    else if (key === "nofollow") directives.follow = false;
    else if (key === "max-image-preview") {
      if (rawValue === "none" || rawValue === "standard" || rawValue === "large") {
        directives["max-image-preview"] = rawValue;
      }
    } else if (key === "max-snippet") {
      const parsed = Number(rawValue);
      if (Number.isInteger(parsed)) directives["max-snippet"] = parsed;
    } else if (key === "max-video-preview") {
      const parsed = Number(rawValue);
      if (Number.isInteger(parsed)) directives["max-video-preview"] = parsed;
    }
  }

  return Object.keys(directives).length > 0 ? directives : null;
}

interface PageSeoInput extends ResolvedSeo {
  path: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  publishedTime?: Date;
  modifiedTime?: Date;
  authors?: string[];
  section?: string;
  tags?: string[];
}

export async function buildPageMetadata({
  title,
  description,
  keywords,
  canonical,
  robots,
  path,
  imageUrl,
  imageAlt,
  publishedTime,
  modifiedTime,
  authors,
  section,
  tags,
}: PageSeoInput): Promise<Metadata> {
  const settings = await getSiteSettings();
  const resolvedImageKey = imageUrl ?? settings.ogImage.key;
  const image = (resolvedImageKey ? r2PublicUrl(resolvedImageKey) : "") || (settings.ogImage.key ? r2PublicUrl(settings.ogImage.key) : undefined);
  const resolvedImageAlt = image
    ? imageUrl
      ? imageAlt ?? undefined
      : settings.ogImage.alt ?? undefined
    : undefined;
  const canonicalUrl = canonical ?? path;
  const cleanTitle = title
    .replace(new RegExp(`\\s*[|\\-–—]\\s*${settings.siteName}\\s*$`), "")
    .trim() || title;
  const shared = {
    url: canonicalUrl,
    siteName: settings.siteName,
    locale: "fa_IR",
    title: cleanTitle,
    description: description ?? undefined,
    images: image ? [{ url: image, ...(resolvedImageAlt ? { alt: resolvedImageAlt } : {}) }] : undefined,
  };

  return {
    title: cleanTitle,
    description: description ?? undefined,
    keywords: keywords ?? undefined,
    alternates: { canonical: canonicalUrl },
    robots: robots ?? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    openGraph: publishedTime
      ? {
          ...shared,
          type: "article",
          publishedTime: publishedTime.toISOString(),
          ...(modifiedTime ? { modifiedTime: modifiedTime.toISOString() } : {}),
          ...(authors?.length ? { authors } : {}),
          ...(section ? { section } : {}),
          ...(tags?.length ? { tags } : {}),
        }
      : { ...shared, type: "website" },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: cleanTitle,
      description: description ?? undefined,
      images: image ? [image] : undefined,
    },
  };
}

export async function buildStaticMetadata(input: {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  robots?: RobotsDirectives;
}): Promise<Metadata> {
  return buildPageMetadata({
    title: input.title,
    description: input.description,
    keywords: input.keywords ?? null,
    canonical: input.path,
    robots: input.robots ?? null,
    path: input.path,
  });
}
