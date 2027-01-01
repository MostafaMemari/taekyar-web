import type { PrismaClient } from "@prisma/client";

import { TECHNIQUE_CONTENT_VERSION, TECHNIQUE_SEED } from "./seed-data/techniques.ts";

export async function seedTechniques(prisma: PrismaClient) {
  const familyIdBySlug = new Map<string, number>();
  const familyOrder = new Map<string, number>();

  for (const seed of TECHNIQUE_SEED) {
    if (!familyOrder.has(seed.family.slug)) familyOrder.set(seed.family.slug, familyOrder.size);
    let familyId = familyIdBySlug.get(seed.family.slug);
    if (!familyId) {
      const familyImageKey = `uploads/2027/01/family-${seed.family.slug}.webp`;
      const family = await prisma.techniqueFamily.upsert({
        where: { slug: seed.family.slug },
        update: {
          name: seed.family.name,
          korean: seed.family.korean,
          group: seed.family.group,
          description: seed.family.description,
          sortOrder: familyOrder.get(seed.family.slug) ?? 0,
        },
        create: {
          slug: seed.family.slug,
          name: seed.family.name,
          korean: seed.family.korean,
          group: seed.family.group,
          description: seed.family.description,
          sortOrder: familyOrder.get(seed.family.slug) ?? 0,
          image: familyImageKey,
          imageAlt: `تصویر خانواده فن ${seed.family.name} در تکواندو`,
        },
      });
      await prisma.techniqueFamily.updateMany({
        where: { id: family.id, image: null },
        data: { image: familyImageKey, imageAlt: `تصویر خانواده فن ${seed.family.name} در تکواندو` },
      });
      familyId = family.id;
      familyIdBySlug.set(seed.family.slug, familyId);
    }

    const existing = await prisma.technique.findUnique({
      where: { familyId_slug: { familyId, slug: seed.item.slug } },
      select: { extras: true, image: true, imageAlt: true },
    });
    const existingExtras =
      existing?.extras && typeof existing.extras === "object" && !Array.isArray(existing.extras)
        ? (existing.extras as Record<string, unknown>)
        : {};
    const existingVersion =
      typeof existingExtras.contentVersion === "number" ? existingExtras.contentVersion : 0;
    const shouldUpdateContent =
      existingExtras.manualContent !== true && existingVersion < TECHNIQUE_CONTENT_VERSION;
    const content = {
        name: seed.item.name,
        korean: seed.item.korean,
        latin: seed.item.latin,
        belt: seed.item.belt,
        level: seed.item.level,
        uses: seed.item.uses,
        hint: seed.item.hint,
        summary: seed.detail.summary,
        phases: seed.detail.phases,
        steps: seed.detail.steps,
        coachPoints: seed.detail.coachPoints,
        mistakes: seed.detail.mistakes,
        dose: seed.detail.dose,
        combinations: seed.detail.combinations,
        mastery: seed.detail.mastery,
        extras: {
          ...existingExtras,
          contentVersion: TECHNIQUE_CONTENT_VERSION,
          doseMetrics: seed.detail.doseMetrics ?? [],
          doseNote: seed.detail.doseNote ?? null,
          combinationsNote: seed.detail.combinationsNote ?? null,
          related: seed.detail.related ?? [],
          movements: seed.detail.movements ?? [],
          movementsSource: seed.detail.movementsSource ?? null,
        },
    };

    const imageKey = `uploads/2027/01/technique-${seed.family.slug}-${seed.item.slug}-studio.webp`;
    const imageUpdate = existing?.image && !existing.image.endsWith(`technique-${seed.family.slug}-${seed.item.slug}.webp`) ? {} : { image: imageKey, imageAlt: existing?.imageAlt ?? `تصویر اجرای ${seed.item.name} در تکواندو` };
    await prisma.technique.upsert({
      where: { familyId_slug: { familyId, slug: seed.item.slug } },
      update: { ...(shouldUpdateContent ? content : {}), ...imageUpdate },
      create: {
        slug: seed.item.slug,
        familyId,
        ...content,
        image: imageKey,
        imageAlt: `تصویر اجرای ${seed.item.name} در تکواندو`,
        sortOrder: seed.sortOrder,
        status: "PUBLISHED",
      },
    });
  }

  const keep = TECHNIQUE_SEED.map((seed) => ({
    family: { slug: seed.family.slug },
    slug: seed.item.slug,
  }));
  await prisma.technique.deleteMany({
    where: { NOT: { OR: keep } },
  });
  return prisma.technique.count();
}
