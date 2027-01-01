import type { SeoOverrides } from "@/lib/seo/seo";
import { normalizePersianValue } from "@/lib/text/normalize";
import {
  isGenericArticleCover,
  resolveArticleCover,
} from "./article-covers";

export interface PostCategoryRef {
  id: number;
  name: string;
  slug: string;
  path: string;
  image: string | null;
}

export interface FaqRef {
  id: number;
  question: string;
  answer: string;
  order: number;
}

export interface ArticleExtras {
  quickSummary: string | null;
  coachTip: string | null;
  keyPoints: string[];
  safetyNote: string | null;
  practicePlan: string | null;
}

export interface BlogPost extends ArticleExtras {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  categories: PostCategoryRef[];
  category: string | null;
  categoryPath: string | null;
  categoryImage: string | null;
  tags: Array<{ id: number; name: string; slug: string }>;
  faqs: FaqRef[];
  date: Date | null;
  readTimeMinutes: number | null;
  coverImage: string | null;
  coverImageAlt: string | null;
  seo: SeoOverrides | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface PostWithContent extends BlogPost {
  content: string;
}

export interface BlogPostRow {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  date: Date | null;
  readTimeMinutes: number | null;
  content?: unknown;
  coverImage: string | null;
  coverImageAlt: string | null;
  quickSummary?: string | null;
  coachTip?: string | null;
  keyPoints?: unknown;
  safetyNote?: string | null;
  practicePlan?: string | null;
  seo: SeoOverrides | null;
  createdAt: Date;
  updatedAt: Date;
  categories: PostCategoryRef[];
  tags: Array<{ id: number; name: string; slug: string }>;
  faqs?: FaqRef[];
}

export function toBlogPost(post: BlogPostRow): BlogPost {
  const categories = [...post.categories].sort((a, b) => a.id - b.id);
  const primaryCategory = categories[0] ?? null;
  const cover = resolveArticleCover(
    post.slug,
    post.coverImage,
    post.coverImageAlt,
  );
  const categoryImage =
    primaryCategory?.image && !isGenericArticleCover(primaryCategory.image)
      ? primaryCategory.image
      : null;
  return normalizePersianValue({
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    categories,
    category: primaryCategory?.name ?? null,
    categoryPath: primaryCategory?.path ?? null,
    categoryImage,
    tags: post.tags,
    faqs: [...(post.faqs ?? [])].sort((a, b) => a.order - b.order || a.id - b.id),
    date: post.date,
    readTimeMinutes: post.readTimeMinutes,
    coverImage: cover.coverImage,
    coverImageAlt: cover.coverImageAlt,
    quickSummary: post.quickSummary ?? null,
    coachTip: post.coachTip ?? null,
    keyPoints: Array.isArray(post.keyPoints) ? post.keyPoints.filter((item): item is string => typeof item === "string") : [],
    safetyNote: post.safetyNote ?? null,
    practicePlan: post.practicePlan ?? null,
    seo: post.seo,
    createdAt: post.createdAt,
    updatedAt: post.updatedAt,
  });
}

export const POST_INCLUDE = {
  categories: true,
  tags: true,
  seo: true,
  faqs: {
    where: { isActive: true },
    orderBy: { order: "asc" as const },
    select: { id: true, question: true, answer: true, order: true },
  },
} as const;

export function toPostRows(posts: Array<BlogPostRow & { content?: unknown }>): BlogPost[] {
  return posts.map(toBlogPost);
}
