import type { Prisma } from "@prisma/client";
import { notFound } from "next/navigation";

import { DashboardEmptyState } from "@/components/dashboard/shared/dashboard-empty-state";
import { DashboardPageHeader } from "@/components/dashboard/shared/dashboard-page-header";
import { TechniqueForm } from "@/components/dashboard/techniques/technique-form";
import { TECHNIQUE_LABELS } from "@/data/dashboard/ui";
import type { TechniqueInput } from "@/lib/admin/types";
import { prisma } from "@/lib/prisma";
import { getTechniqueFamilyOptions } from "@/lib/techniques/families";
import { resolveCoverImage } from "@/lib/media/cover-image";

export const dynamic = "force-dynamic";

interface EditTechniquePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: EditTechniquePageProps) {
  const { id } = await params;
  const technique = await prisma.technique
    .findUnique({ where: { id: Number(id) }, select: { name: true } })
    .catch(() => null);
  return {
    title: technique
      ? `${TECHNIQUE_LABELS.editTitle} — ${technique.name}`
      : TECHNIQUE_LABELS.editTitle,
  };
}

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

export default async function EditTechniquePage({ params }: EditTechniquePageProps) {
  const { id } = await params;
  const techniqueId = Number(id);
  if (!Number.isInteger(techniqueId) || techniqueId <= 0) notFound();

  let families: { id: number; name: string; slug: string }[] = [];
  let technique: Prisma.TechniqueGetPayload<{ include: { seo: true } }> | null = null;
  let dbError = false;
  try {
    [families, technique] = await Promise.all([
getTechniqueFamilyOptions(),
      prisma.technique.findUnique({ where: { id: techniqueId }, include: { seo: true } }),
    ]);
  } catch (error) {
    console.error("Failed to load technique editor", error);
    dbError = true;
  }

  if (!dbError && !technique) notFound();

  const initial: TechniqueInput | null = technique
    ? {
        familyId: technique.familyId,
        name: technique.name,
        korean: technique.korean,
        latin: technique.latin,
        slug: technique.slug,
        belt: technique.belt,
        level: technique.level,
        uses: asArray<string>(technique.uses),
        hint: technique.hint,
        summary: technique.summary,
        image: technique.image,
        imageAlt: technique.imageAlt,
        videoUrl: technique.videoUrl,
        phases: asArray<TechniqueInput["phases"][number]>(technique.phases),
        steps: asArray<TechniqueInput["steps"][number]>(technique.steps),
        coachPoints: asArray<string>(technique.coachPoints),
        mistakes: asArray<TechniqueInput["mistakes"][number]>(technique.mistakes),
        dose: asArray<TechniqueInput["dose"][number]>(technique.dose),
        combinations: asArray<string | string[]>(technique.combinations),
        mastery: asArray<string>(technique.mastery),
        extras:
          technique.extras &&
          typeof technique.extras === "object" &&
          !Array.isArray(technique.extras)
            ? (technique.extras as TechniqueInput["extras"])
            : {},
        sortOrder: technique.sortOrder,
        status: technique.status,
        seoTitle: technique.seo?.seoTitle ?? null,
        seoDescription: technique.seo?.seoDescription ?? null,
        keywords: technique.seo?.keywords ?? null,
        canonical: technique.seo?.canonical ?? null,
        robotsTags: technique.seo?.robotsTags ?? null,
      }
    : null;

  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title={TECHNIQUE_LABELS.editTitle}
        description={TECHNIQUE_LABELS.editDescription}
      />
      {dbError || !initial ? (
        <DashboardEmptyState
          variant="error"
          title={TECHNIQUE_LABELS.dbError}
          hint={TECHNIQUE_LABELS.dbErrorHint}
        />
      ) : (
        <TechniqueForm
          mode="edit"
          currentId={techniqueId}
          families={families}
          initial={initial}
          initialCoverUrl={resolveCoverImage(initial.image)}
        />
      )}
    </div>
  );
}
