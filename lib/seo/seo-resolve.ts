import type { ResolvedSeo, SeoOverrides } from "@/lib/seo/seo";
import { parseRobotsTags } from "@/lib/seo/seo";
import { SITE_URL } from "@/lib/site/site";

interface SeoFallbacks {
  title: string;
  description?: string | null;
  defaultDescription?: string | null;
  canonicalPath: string;
}

function toAbsoluteUrl(value: string): string {
  if (/^https?:\/\//i.test(value)) return value;
  return `${SITE_URL}${value.startsWith("/") ? value : `/${value}`}`;
}

export function resolveSeo(
  overrides: SeoOverrides | null | undefined,
  { title, description, defaultDescription, canonicalPath }: SeoFallbacks,
): ResolvedSeo {
  const seoTitle = overrides?.seoTitle?.trim();
  const seoDescription = overrides?.seoDescription?.trim();
  const keywords = overrides?.keywords?.trim();
  const canonical = overrides?.canonical?.trim();

  return {
    title: seoTitle || title,
    description: seoDescription || description?.trim() || defaultDescription?.trim() || null,
    keywords: keywords || null,
    canonical: toAbsoluteUrl(canonical || canonicalPath),
    robots: parseRobotsTags(overrides?.robotsTags),
  };
}
