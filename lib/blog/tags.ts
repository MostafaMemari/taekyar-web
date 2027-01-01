import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { normalizePersianValue } from "@/lib/text/normalize";

export const getTags = cache(async () => {
  try {
    return normalizePersianValue(
      await prisma.tag.findMany({
      orderBy: { name: "asc" },
      include: {
        _count: {
          select: { posts: { where: { status: "PUBLISHED", deletedAt: null } } },
        },
      },
      }),
    );
  } catch {
    return [];
  }
});

export const getTagBySlug = cache(async (slug: string) => {
  try {
    const tag = await prisma.tag.findUnique({ where: { slug }, include: { seo: true } });
    return tag ? normalizePersianValue(tag) : null;
  } catch (error) {
    throw error;
  }
});
