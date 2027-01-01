import { CACHE_TAGS, cachedPublicData } from "@/lib/cache/server-cache";
import { prisma } from "@/lib/prisma";
import { normalizePersianValue } from "@/lib/text/normalize";

export const getTags = cachedPublicData(
  "blog-tags-v2",
  async () =>
    normalizePersianValue(
      await prisma.tag.findMany({
        orderBy: { name: "asc" },
        include: {
          _count: {
            select: { posts: { where: { status: "PUBLISHED", deletedAt: null } } },
          },
        },
      }),
    ),
  { tags: [CACHE_TAGS.blog, CACHE_TAGS.tags, CACHE_TAGS.posts, CACHE_TAGS.menus, CACHE_TAGS.sitemap], fallback: [] },
);

export const getTagBySlug = cachedPublicData(
  "blog-tag-by-slug-v2",
  async (slug: string) => {
    const tag = await prisma.tag.findUnique({ where: { slug }, include: { seo: true } });
    return tag ? normalizePersianValue(tag) : null;
  },
  { tags: [CACHE_TAGS.blog, CACHE_TAGS.tags, CACHE_TAGS.menus, CACHE_TAGS.sitemap] },
);
