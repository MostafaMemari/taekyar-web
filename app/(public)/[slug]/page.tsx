import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/shared/json-ld";
import { ReferenceCrumbs } from "@/components/reference/reference-ui";
import { getPublishedPageBySlug, getPublishedPageSlugs, pageMetaDescriptionFallback } from "@/lib/site/pages";
import { htmlToPlainText, parsePostHtml, sanitizePostHtml } from "@/lib/blog/post-content";
import { buildPageMetadata } from "@/lib/seo/seo";
import { resolveSeo } from "@/lib/seo/seo-resolve";
import { pageHref } from "@/lib/routes";
import { resolveCoverImage } from "@/lib/media/cover-image";
import { SITE_NAME } from "@/lib/site/site";
import { formatFaDate } from "@/lib/utils";

interface StaticPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getPublishedPageSlugs();
  return slugs.map((slug) => ({ slug }));
}

function decodeParam(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export async function generateMetadata({ params }: StaticPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPublishedPageBySlug(decodeParam(slug));

  if (!page) return { title: "برگه یافت نشد" };

  const seo = resolveSeo(page.seo, {
    title: page.title,
    description: pageMetaDescriptionFallback(page.content),
    canonicalPath: pageHref(page.slug),
  });

  return buildPageMetadata({
    ...seo,
    path: pageHref(page.slug),
    imageUrl: page.coverImage,
    imageAlt: page.coverImageAlt ?? page.title,
    publishedTime: page.publishedAt ?? page.createdAt,
  });
}

export default async function StaticPage({ params }: StaticPageProps) {
  const { slug } = await params;
  const page = await getPublishedPageBySlug(decodeParam(slug));

  if (!page) notFound();

  const content = sanitizePostHtml(parsePostHtml(page.content));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: page.title,
          url: pageHref(page.slug),
          ...(page.coverImage ? { image: resolveCoverImage(page.coverImage) ?? "" } : {}),
          datePublished: (page.publishedAt ?? page.createdAt).toISOString(),
          dateModified: page.updatedAt.toISOString(),
          publisher: { "@type": "Organization", name: SITE_NAME },
        }}
      />
      <div className="wrap ref-page">
        <div className="mx-auto max-w-3xl">
          <ReferenceCrumbs items={[{ name: "خانه", path: "/" }, { name: page.title }]} />
          <span className="eyebrow">برگه تک یار</span>
          <h1 className="text-balance">{page.title}</h1>
          <p className="ref-meta">
            آخرین به روزرسانی:{" "}
            <time dateTime={page.updatedAt.toISOString()}>{formatFaDate(page.updatedAt)}</time>
          </p>

          {resolveCoverImage(page.coverImage) ? (
            <div className="ref-cover">
              <Image
                src={resolveCoverImage(page.coverImage) ?? ""}
                alt={page.coverImageAlt || page.title}
                width={980}
                height={464}
                priority
                unoptimized
              />
            </div>
          ) : null}

          <div className="ref-card mt-7">
            {htmlToPlainText(content).trim() ? (
              <article className="ref-prose" dangerouslySetInnerHTML={{ __html: content }} />
            ) : (
              <p className="ref-meta">متن این برگه هنوز کامل نشده است؛ به زودی به روز می شود.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
