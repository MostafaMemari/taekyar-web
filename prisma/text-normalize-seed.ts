import type { PrismaClient } from "@prisma/client";

import { normalizePersianValue } from "../lib/text/normalize.ts";

function changedData<T extends Record<string, unknown>>(row: T, fields: Array<keyof T>) {
  const data: Record<string, unknown> = {};
  for (const field of fields) {
    const normalized = normalizePersianValue(row[field]);
    if (JSON.stringify(normalized) !== JSON.stringify(row[field])) data[String(field)] = normalized;
  }
  return data;
}

async function normalizeRows<T extends { id: number }>(
  rows: T[],
  fields: Array<keyof T>,
  update: (id: number, data: Record<string, unknown>) => Promise<unknown>,
) {
  for (const row of rows) {
    const data = changedData(row as Record<string, unknown>, fields as string[]);
    if (Object.keys(data).length > 0) await update(row.id, data);
  }
}

export async function normalizeDatabaseText(prisma: PrismaClient) {
  const [posts, pages, categories, tags, faqs, menus, comments, seoRows, settings, families, techniques] =
    await Promise.all([
      prisma.post.findMany({
        select: { id: true, title: true, excerpt: true, content: true, coverImageAlt: true },
      }),
      prisma.page.findMany({
        select: { id: true, title: true, content: true, coverImageAlt: true },
      }),
      prisma.category.findMany({
        select: { id: true, name: true, imageAlt: true, description: true },
      }),
      prisma.tag.findMany({
        select: { id: true, name: true, imageAlt: true, description: true },
      }),
      prisma.faq.findMany({ select: { id: true, question: true, answer: true } }),
      prisma.menuItem.findMany({ select: { id: true, title: true } }),
      prisma.comment.findMany({
        select: { id: true, author: true, role: true, date: true, message: true },
      }),
      prisma.seoMetadata.findMany({
        select: { id: true, seoTitle: true, seoDescription: true, keywords: true },
      }),
      prisma.siteSettings.findMany({
        select: {
          id: true,
          siteName: true,
          siteTitle: true,
          siteDescription: true,
          defaultSeoTitle: true,
          defaultSeoDescription: true,
          logoImageAlt: true,
          faviconImageAlt: true,
          defaultOgImageAlt: true,
        },
      }),
      prisma.techniqueFamily.findMany({
        select: { id: true, name: true, group: true, description: true },
      }),
      prisma.technique.findMany({
        select: {
          id: true,
          name: true,
          belt: true,
          level: true,
          uses: true,
          hint: true,
          summary: true,
          imageAlt: true,
          phases: true,
          steps: true,
          coachPoints: true,
          mistakes: true,
          dose: true,
          combinations: true,
          mastery: true,
          extras: true,
        },
      }),
    ]);

  await normalizeRows(posts, ["title", "excerpt", "content", "coverImageAlt"], (id, data) =>
    prisma.post.update({ where: { id }, data }),
  );
  await normalizeRows(pages, ["title", "content", "coverImageAlt"], (id, data) =>
    prisma.page.update({ where: { id }, data }),
  );
  const categoryNames = new Set(categories.map((category) => category.name));
  for (const category of categories) {
    const data = changedData(category, ["name", "imageAlt", "description"]);
    if (typeof data.name === "string" && data.name !== category.name && categoryNames.has(data.name)) {
      delete data.name;
    }
    if (Object.keys(data).length > 0) {
      await prisma.category.update({ where: { id: category.id }, data });
      if (typeof data.name === "string") categoryNames.add(data.name);
    }
  }
  const tagNames = new Set(tags.map((tag) => tag.name));
  for (const tag of tags) {
    const data = changedData(tag, ["name", "imageAlt", "description"]);
    if (typeof data.name === "string" && data.name !== tag.name && tagNames.has(data.name)) {
      delete data.name;
    }
    if (Object.keys(data).length > 0) {
      await prisma.tag.update({ where: { id: tag.id }, data });
      if (typeof data.name === "string") tagNames.add(data.name);
    }
  }
  await normalizeRows(faqs, ["question", "answer"], (id, data) =>
    prisma.faq.update({ where: { id }, data }),
  );
  await normalizeRows(menus, ["title"], (id, data) =>
    prisma.menuItem.update({ where: { id }, data }),
  );
  for (const comment of comments) {
    const data = changedData(comment, ["author", "role", "date", "message"]);
    if (Object.keys(data).length > 0) {
      await prisma.comment.update({ where: { id: comment.id }, data });
    }
  }
  await normalizeRows(seoRows, ["seoTitle", "seoDescription", "keywords"], (id, data) =>
    prisma.seoMetadata.update({ where: { id }, data }),
  );
  await normalizeRows(
    settings,
    [
      "siteName",
      "siteTitle",
      "siteDescription",
      "defaultSeoTitle",
      "defaultSeoDescription",
      "logoImageAlt",
      "faviconImageAlt",
      "defaultOgImageAlt",
    ],
    (id, data) => prisma.siteSettings.update({ where: { id }, data }),
  );
  await normalizeRows(families, ["name", "group", "description"], (id, data) =>
    prisma.techniqueFamily.update({ where: { id }, data }),
  );
  await normalizeRows(
    techniques,
    [
      "name",
      "belt",
      "level",
      "uses",
      "hint",
      "summary",
      "imageAlt",
      "phases",
      "steps",
      "coachPoints",
      "mistakes",
      "dose",
      "combinations",
      "mastery",
      "extras",
    ],
    (id, data) => prisma.technique.update({ where: { id }, data }),
  );
}
