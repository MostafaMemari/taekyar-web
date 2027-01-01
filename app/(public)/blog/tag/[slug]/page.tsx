import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Tag } from "lucide-react";

import { TaxonomyArchive } from "@/components/blog/taxonomy-archive";
import { JsonLd } from "@/components/shared/json-ld";
import { BLOG_INDEX_LABELS, BLOG_PAGINATION } from "@/data/blog/index-page";
import { TAG_PAGE_LABELS } from "@/data/blog/tag-page";
import { archiveJsonLd, breadcrumbJsonLd } from "@/lib/blog/structured-data";
import {
  buildArchiveHref,
  getPaginatedPostsByTag,
  getTagBySlug,
  getTags,
  normalizeBlogQuery,
  resolveArchivePage,
} from "@/lib/blog";
import { buildPageMetadata } from "@/lib/seo/seo";
import { resolveSeo } from "@/lib/seo/seo-resolve";
import { htmlToPlainText } from "@/lib/blog/post-content";
import { tagHref } from "@/lib/routes";
import { SITE_NAME } from "@/lib/site/site";
import { getSiteSettings } from "@/lib/site/site-settings";
import { toFaDigits } from "@/lib/utils";

export const revalidate = 3600;

interface TagPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string; q?: string }>;
}

export async function generateStaticParams() {
  const tags = await getTags();
  return tags.map((tag: { slug: string }) => ({ slug: tag.slug }));
}

function decodeSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

export async function generateMetadata({
  params,
  searchParams,
}: TagPageProps): Promise<Metadata> {
  const [{ slug }, { page, q }] = await Promise.all([params, searchParams]);
  const tag = await getTagBySlug(decodeSegment(slug));

  if (!tag) return { title: "برچسب یافت نشد" };

  const query = normalizeBlogQuery(q);
  const requestedPage = resolveArchivePage(page);
  const basePath = tagHref(tag.slug);
  const { totalCount } = await getPaginatedPostsByTag(tag.id, {
    page: requestedPage,
    perPage: BLOG_PAGINATION.postsPerPage,
    query,
  });
  const totalPages = Math.max(1, Math.ceil(totalCount / BLOG_PAGINATION.postsPerPage));
  const currentPage = Math.min(requestedPage, totalPages);

  const plainDescription = tag.description ? htmlToPlainText(tag.description) : null;

  const seo = resolveSeo(tag.seo, {
    title: query
      ? `${BLOG_INDEX_LABELS.searchResultsPrefix} «${query}» در ${tag.name}`
      : currentPage > 1
        ? `${tag.name} · صفحه ${toFaDigits(currentPage)}`
        : tag.name,
    description: plainDescription,
    defaultDescription: `مقاله های مرتبط با «${tag.name}» در مجله ${SITE_NAME}.`,
    canonicalPath: basePath,
  });

  const paginatedPath = buildArchiveHref(basePath, { page: currentPage });

  return {
    ...(await buildPageMetadata({
      ...seo,
      ...(currentPage > 1 && !query && !tag.seo?.canonical?.trim()
        ? { canonical: paginatedPath }
        : {}),
      path: paginatedPath,
      imageUrl: tag.image,
      imageAlt: tag.imageAlt ?? tag.name,
    })),
    ...(query ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function TagPage({ params, searchParams }: TagPageProps) {
  const [{ slug }, { page, q }] = await Promise.all([params, searchParams]);
  const tag = await getTagBySlug(decodeSegment(slug));
  if (!tag) notFound();

  const basePath = tagHref(tag.slug);
  const query = normalizeBlogQuery(q);
  const requestedPage = resolveArchivePage(page);
  const [firstFetch, tags, settings] = await Promise.all([
    getPaginatedPostsByTag(tag.id, {
      page: requestedPage,
      perPage: BLOG_PAGINATION.postsPerPage,
      query,
    }),
    getTags(),
    getSiteSettings(),
  ]);
  const totalPages = Math.max(
    1,
    Math.ceil(firstFetch.totalCount / BLOG_PAGINATION.postsPerPage),
  );
  const currentPage = Math.min(requestedPage, totalPages);
  const { posts: visiblePosts } =
    currentPage === requestedPage
      ? firstFetch
      : await getPaginatedPostsByTag(tag.id, {
          page: currentPage,
          perPage: BLOG_PAGINATION.postsPerPage,
          query,
        });
  const totalCount = firstFetch.totalCount;
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "مجله تک یار", path: "/blog" },
    { name: tag.name, path: basePath },
  ];
  const sortedTags = tags
    .filter((item: (typeof tags)[number]) => item._count.posts > 0 || item.id === tag.id)
    .sort((a: (typeof tags)[number], b: (typeof tags)[number]) => b._count.posts - a._count.posts);
  const visibleTags = sortedTags.slice(0, 12);
  if (!visibleTags.some((item: (typeof tags)[number]) => item.id === tag.id)) {
    const activeTag = sortedTags.find((item: (typeof tags)[number]) => item.id === tag.id);
    if (activeTag) visibleTags.push(activeTag);
  }
  const chips = visibleTags.map((item: (typeof tags)[number]) => ({
    name: item.name,
    path: buildArchiveHref(tagHref(item.slug), { query }),
  }));
  const plainDescription = tag.description ? htmlToPlainText(tag.description) : null;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={archiveJsonLd({
          name: tag.name,
          path: buildArchiveHref(basePath, { page: currentPage }),
          description: plainDescription,
          imageUrl: tag.image,
          posts: visiblePosts,
          totalCount,
        })}
      />
      <TaxonomyArchive
        eyebrow={TAG_PAGE_LABELS.eyebrow}
        title={tag.name}
        description={tag.description}
        fallbackDescription={TAG_PAGE_LABELS.fallbackDescription}
        imageUrl={tag.image}
        imageAlt={tag.imageAlt}
        placeholderIcon={Tag}
        posts={visiblePosts}
        totalCount={totalCount}
        breadcrumbs={breadcrumbs}
        basePath={basePath}
        query={query}
        searchPlaceholder={TAG_PAGE_LABELS.searchPlaceholder}
        emptyTitle={TAG_PAGE_LABELS.emptyTitle}
        emptyState={TAG_PAGE_LABELS.emptyState}
        pagination={{
          currentPage,
          totalPages,
          hrefFor: (targetPage) =>
            buildArchiveHref(basePath, { query, page: targetPage }),
        }}
        chips={chips}
        chipsLabel={TAG_PAGE_LABELS.chipsNav}
        chipActivePath={basePath}
        allChip={{
          name: TAG_PAGE_LABELS.allPostsChip,
          path: buildArchiveHref("/blog", { query }),
        }}
        appDownloadUrl={settings.appDownloadUrl}
      />
    </>
  );
}
