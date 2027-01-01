import type { PrismaClient } from "@prisma/client";

import { BELT_PAGES } from "../data/reference/belts.ts";

export async function seedBelts(prisma: PrismaClient) {
  for (const [index, belt] of BELT_PAGES.entries()) {
    const existing = await prisma.belt.findUnique({
      where: { slug: belt.slug },
      select: { id: true },
    });
    if (existing) continue;
    await prisma.belt.create({
      data: {
        slug: belt.slug,
        name: belt.name,
        color: belt.color,
        poomsae: belt.poomsae,
        goal: belt.goal,
        tags: [...belt.tags],
        beltValues: [...belt.beltValues],
        conditions: belt.conditions.map((condition) => ({ ...condition })),
        learningPathTitle: belt.learningPathTitle,
        learningPathDescription: belt.learningPathDescription,
        faq: belt.faq.map((entry) => ({ ...entry })),
        sortOrder: index,
        seo: {
          create: {
            seoTitle: belt.seoTitle,
            seoDescription: belt.seoDescription,
            keywords: belt.keywords,
          },
        },
      },
    });
  }
  return prisma.belt.count();
}
