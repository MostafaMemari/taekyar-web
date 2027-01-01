import type { BlogPost } from "./types";
import { postHref } from "@/lib/routes";
import { r2PublicUrl } from "@/lib/media/r2-url";
import { SITE_NAME, SITE_URL } from "@/lib/site/site";
import type { SiteSettings } from "@/lib/site/site-settings";
import type { TechniqueRecord } from "@/lib/techniques";
import type { BeltPageData } from "@/data/reference/belts";

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

export function breadcrumbJsonLd(entries: BreadcrumbEntry[]) {
  const items = entries[0]?.path === "/" ? entries : [{ name: SITE_NAME, path: "/" }, ...entries];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: absoluteUrl(entry.path),
    })),
  };
}

interface ArchiveJsonLdInput {
  name: string;
  path: string;
  description?: string | null;
  imageUrl?: string | null;
  posts: BlogPost[];
  totalCount?: number;
}

export function archiveJsonLd({ name, path, description, imageUrl, posts, totalCount }: ArchiveJsonLdInput) {
  const image = imageUrl ? r2PublicUrl(imageUrl) || undefined : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    url: absoluteUrl(path),
    inLanguage: "fa-IR",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    ...(description ? { description } : {}),
    ...(image ? { image } : {}),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: totalCount ?? posts.length,
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(postHref(post.slug)),
        name: post.title,
      })),
    },
  };
}

export function articleJsonLd(post: BlogPost) {
  const image = post.coverImage ?? post.categoryImage;
  const keywords = post.seo?.keywords?.trim() || post.tags.map((tag) => tag.name).join("، ");
  const description = post.seo?.seoDescription?.trim() || post.quickSummary || post.excerpt;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    ...(description ? { description } : {}),
    ...(image && r2PublicUrl(image) ? { image: r2PublicUrl(image) } : {}),
    datePublished: (post.date ?? post.createdAt).toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntityOfPage: absoluteUrl(postHref(post.slug)),
    ...(post.category ? { articleSection: post.category } : {}),
    ...(keywords ? { keywords } : {}),
    ...(post.quickSummary ? { abstract: post.quickSummary } : {}),
    inLanguage: "fa-IR",
    isAccessibleForFree: true,
  };
}

export function organizationJsonLd(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: settings.siteName,
    url: SITE_URL,
    description: settings.siteDescription,
    ...(settings.logo.url ? { logo: settings.logo.url } : {}),
    ...(settings.socials.length > 0 ? { sameAs: settings.socials.map((social) => social.href) } : {}),
  };
}

export function websiteJsonLd(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: settings.siteName,
    url: SITE_URL,
    description: settings.siteDescription,
    inLanguage: "fa-IR",
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/blog?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function beltJsonLd(
  belt: BeltPageData,
  entries: readonly { item: { name: string; slug: string }; familySlug: string }[],
) {
  const page = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: belt.seoTitle,
    description: belt.seoDescription,
    url: absoluteUrl(`/belts/${belt.slug}`),
    inLanguage: "fa-IR",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@type": "Thing", name: `کمربند ${belt.name} تکواندو` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: entries.length,
      itemListElement: entries.map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: entry.item.name,
        url: absoluteUrl(`/techniques/${entry.familySlug}/${entry.item.slug}`),
      })),
    },
  };
  if (belt.faq.length === 0) return page;
  return [
    page,
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: belt.faq.map((entry) => ({
        "@type": "Question",
        name: entry.question,
        acceptedAnswer: { "@type": "Answer", text: entry.answer },
      })),
    },
  ];
}

export function techniqueJsonLd(record: TechniqueRecord) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `آموزش ${record.item.name}`,
    description: record.detail.summary,
    url: absoluteUrl(record.href),
    mainEntityOfPage: absoluteUrl(record.href),
    inLanguage: "fa-IR",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@type": "Thing", name: `${record.item.name} تکواندو` },
    ...(record.item.videoUrl ? { video: { "@type": "VideoObject", name: record.item.name, contentUrl: record.item.videoUrl } } : {}),
    step: record.detail.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      ...(step.title ? { name: step.title } : {}),
      text: step.description,
      url: `${absoluteUrl(record.href)}#step-${index + 1}`,
    })),
    ...(record.updatedAt ? { dateModified: record.updatedAt.toISOString() } : {}),
  };
}

export function techniqueFamilyJsonLd(family: TechniqueRecord["family"], records: TechniqueRecord[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${family.name} (${family.group})`,
    description: family.description,
    url: absoluteUrl(`/techniques/${family.slug}`),
    inLanguage: "fa-IR",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: records.length,
      itemListElement: records.map((record, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: record.item.name,
        url: absoluteUrl(record.href),
      })),
    },
  };
}
