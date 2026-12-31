import { DashboardEmptyState } from "@/components/dashboard/shared/dashboard-empty-state";
import { DashboardPageHeader } from "@/components/dashboard/shared/dashboard-page-header";
import { TechniqueForm } from "@/components/dashboard/techniques/technique-form";
import { TECHNIQUE_LABELS } from "@/data/dashboard/ui";
import type { TechniqueInput } from "@/lib/admin/types";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = { title: TECHNIQUE_LABELS.createTitle };

export default async function NewTechniquePage() {
  let families: { id: number; name: string; slug: string }[] = [];
  let dbError = false;
  try {
    families = await prisma.techniqueFamily.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      select: { id: true, name: true, slug: true },
    });
  } catch {
    dbError = true;
  }

  const initial: TechniqueInput = {
    familyId: families[0]?.id ?? 0,
    name: "",
    korean: "",
    latin: "",
    slug: "",
    belt: "",
    level: "",
    uses: [],
    hint: "",
    summary: null,
    image: null,
    imageAlt: null,
    videoUrl: null,
    phases: [],
    steps: [],
    coachPoints: [],
    mistakes: [],
    dose: [],
    combinations: [],
    mastery: [],
    extras: {},
    sortOrder: 0,
    status: "PUBLISHED",
  };

  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title={TECHNIQUE_LABELS.createTitle}
        description={TECHNIQUE_LABELS.createDescription}
      />
      {dbError || families.length === 0 ? (
        <DashboardEmptyState
          variant="error"
          title={TECHNIQUE_LABELS.dbError}
          hint={TECHNIQUE_LABELS.dbErrorHint}
        />
      ) : (
        <TechniqueForm mode="create" families={families} initial={initial} />
      )}
    </div>
  );
}
