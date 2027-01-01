import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ArticleContent } from "@/components/blog/article-content";
import { ArticleExtrasSection, ArticleQuickSummary } from "@/components/blog/article-extras";
import { CommentsSection } from "@/components/blog/comments/comments-section";
import { PostCover } from "@/components/blog/post-cover";
import { PostFaq } from "@/components/blog/post-faq";
import { PostFooter } from "@/components/blog/post-footer";
import { PostHeader } from "@/components/blog/post-header";
import { RelatedPosts } from "@/components/blog/related-posts";
import {
  findRelatedTechnique,
  RelatedTechnique,
} from "@/components/blog/related-technique";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { TocCollapse } from "@/components/blog/toc-collapse";
import { JsonLd } from "@/components/shared/json-ld";
import { ReferenceCta } from "@/components/reference/reference-ui";
import { BLOG_APP_CTA, POST_LAYOUT, RELATED_POSTS_COUNT } from "@/data/blog/post-config";
import {
  getBlogPosts,
  getCategoryAncestorsByPath,
  getPostBySlug,
  getPostComments,
  getRelatedBlogPosts,
} from "@/lib/blog";
import { getHeadings } from "@/lib/blog/post-content";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/blog/structured-data";
import { categoryHref, postHref } from "@/lib/routes";
import { buildPageMetadata } from "@/lib/seo/seo";
import { resolveSeo } from "@/lib/seo/seo-resolve";
import { getSiteSettings } from "@/lib/site/site-settings";
import { getTechniqueRecords } from "@/lib/techniques";
import { cn } from "@/lib/utils";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 3600;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

function decodeParam(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(decodeParam(slug));

  if (!post) return { title: "مقاله یافت نشد", robots: { index: false, follow: false } };

  const seo = resolveSeo(post.seo, {
    title: post.title,
    description: post.quickSummary ?? post.excerpt,
    canonicalPath: postHref(post.slug),
  });

  return buildPageMetadata({
    ...seo,
    path: postHref(post.slug),
    imageUrl: post.coverImage ?? post.categoryImage,
    imageAlt: post.coverImageAlt ?? post.title,
    publishedTime: post.date ?? post.createdAt,
    modifiedTime: post.updatedAt,
    authors: ["تک یار"],
    section: post.category ?? undefined,
    tags: post.tags.map((tag) => tag.name),
  });
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(decodeParam(slug));

  if (!post) notFound();

  const headings = getHeadings(post.content);
  const [relatedPosts, comments, categoryAncestors, techniqueRecords, settings] =
    await Promise.all([
      getRelatedBlogPosts(post, RELATED_POSTS_COUNT),
      getPostComments(post.slug),
      getCategoryAncestorsByPath(post.categoryPath ?? ""),
      getTechniqueRecords(),
      getSiteSettings(),
    ]);
  const relatedTechnique = findRelatedTechnique(post, techniqueRecords);
  const categoryTrail =
    post.category && post.categoryPath
      ? [
          ...categoryAncestors.map((ancestor) => ({
            name: ancestor.name,
            path: categoryHref(ancestor.path),
          })),
          { name: post.category, path: categoryHref(post.categoryPath) },
        ]
      : [];

  return (
    <div className="wrap ref-page">
      <JsonLd data={articleJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "مجله تک یار", path: "/blog" },
          ...categoryTrail,
          { name: post.title, path: postHref(post.slug) },
        ])}
      />

      <PostHeader post={post} trail={categoryTrail} />
      <PostCover post={post} />

      <div
        className={cn(
          "mt-10 grid gap-8 lg:gap-x-10",
          headings.length > 0 ? POST_LAYOUT.postColumns : "mx-auto max-w-3xl",
        )}
      >
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <TocCollapse items={headings} />

          <article>
            <ArticleQuickSummary post={post} />
            <ArticleContent post={post} content={post.content} />
            <ArticleExtrasSection post={post} />
          </article>

          {relatedTechnique ? <RelatedTechnique record={relatedTechnique} /> : null}

          <PostFaq faqs={post.faqs} />

          <PostFooter slug={post.slug} title={post.title} />

          <CommentsSection comments={comments} postSlug={post.slug} />
        </div>

        {headings.length > 0 ? (
          <aside
            aria-label="ابزارهای مقاله"
            className="hidden min-w-0 lg:col-start-2 lg:row-start-1 lg:block"
          >
            <div className="sticky top-24">
              <TableOfContents items={headings} />
            </div>
          </aside>
        ) : null}
      </div>

      <RelatedPosts posts={relatedPosts} />

      <ReferenceCta
        title={BLOG_APP_CTA.title}
        description={BLOG_APP_CTA.description}
        actionLabel={BLOG_APP_CTA.actionLabel}
        actionHref={settings.appDownloadUrl ?? BLOG_APP_CTA.fallbackHref}
      />
    </div>
  );
}
