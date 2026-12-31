import { TECHNIQUE_FAMILIES } from "@/data/techniques";
import { prisma } from "@/lib/prisma";

export interface TechniqueFamilyOption {
  id: number;
  name: string;
  slug: string;
}

export async function getTechniqueFamilyOptions(): Promise<TechniqueFamilyOption[]> {
  const existing = await prisma.techniqueFamily.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: { id: true, name: true, slug: true },
  });
  const existingSlugs = new Set(existing.map((family: TechniqueFamilyOption) => family.slug));
  const missing = TECHNIQUE_FAMILIES.map((family, index) => ({ family, index })).filter(
    ({ family }) => !existingSlugs.has(family.slug),
  );
  if (missing.length === 0) return existing;

  for (const { family, index } of missing) {
    await prisma.techniqueFamily.upsert({
      where: { slug: family.slug },
      update: {},
      create: {
        slug: family.slug,
        name: family.name,
        korean: family.korean,
        group: family.group,
        description: family.description,
        sortOrder: index,
      },
    });
  }

  return prisma.techniqueFamily.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: { id: true, name: true, slug: true },
  });
}
