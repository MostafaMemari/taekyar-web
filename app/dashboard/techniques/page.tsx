import Link from "next/link";
import { ExternalLink, Pencil, Plus } from "lucide-react";

import { DeleteTechniqueButton } from "@/components/dashboard/techniques/delete-technique-button";
import { DashboardEmptyState } from "@/components/dashboard/shared/dashboard-empty-state";
import { DashboardPageHeader } from "@/components/dashboard/shared/dashboard-page-header";
import {
  DashboardCountChip,
  DashboardSearchField,
  DashboardToolbar,
} from "@/components/dashboard/shared/dashboard-toolbar";
import { RowActionButton } from "@/components/dashboard/shared/row-action-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TECHNIQUE_LABELS } from "@/data/dashboard/ui";
import { prisma } from "@/lib/prisma";
import { getTechniqueFamilyOptions } from "@/lib/techniques/families";
import { toFaDigits } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = { title: TECHNIQUE_LABELS.title };

interface TechniquesPageProps {
  searchParams: Promise<{ q?: string; family?: string; status?: string }>;
}

export default async function TechniquesPage({ searchParams }: TechniquesPageProps) {
  const { q, family, status } = await searchParams;
  const query = (q ?? "").trim();
  const familySlug = (family ?? "").trim();
  const statusFilter = status === "DRAFT" || status === "PUBLISHED" ? status : "";

  let families: { id: number; name: string; slug: string }[] = [];
  let rows: {
    id: number;
    slug: string;
    name: string;
    korean: string;
    latin: string;
    belt: string;
    level: string;
    sortOrder: number;
    status: "DRAFT" | "PUBLISHED";
    family: { name: string; slug: string };
  }[] = [];
  let dbError = false;

  try {
    [families, rows] = await Promise.all([
getTechniqueFamilyOptions(),
      prisma.technique.findMany({
        where: {
          ...(query
            ? {
                OR: [
                  { name: { contains: query } },
                  { korean: { contains: query } },
                  { latin: { contains: query, mode: "insensitive" as const } },
                  { slug: { contains: query } },
                ],
              }
            : {}),
          ...(familySlug ? { family: { slug: familySlug } } : {}),
          ...(statusFilter ? { status: statusFilter } : {}),
        },
        orderBy: [{ family: { sortOrder: "asc" } }, { sortOrder: "asc" }, { id: "asc" }],
        select: {
          id: true,
          slug: true,
          name: true,
          korean: true,
          latin: true,
          belt: true,
          level: true,
          sortOrder: true,
          status: true,
          family: { select: { name: true, slug: true } },
        },
      }),
    ]);
  } catch (error) {
    console.error("Failed to load techniques dashboard", error);
    dbError = true;
  }

  const hasFilters = Boolean(query || familySlug || statusFilter);
  const selectClass =
    "h-10 rounded-lg border border-border bg-background px-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring/40";

  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title={TECHNIQUE_LABELS.title}
        description={TECHNIQUE_LABELS.description}
        actions={
          <Button asChild className="h-10 gap-2 rounded-lg px-4 text-[13px] font-bold">
            <Link href="/dashboard/techniques/new">
              <Plus className="size-4" aria-hidden="true" />
              {TECHNIQUE_LABELS.newTechnique}
            </Link>
          </Button>
        }
      />

      <Card className="gap-0 rounded-xl p-0 shadow-none">
        <DashboardToolbar>
          <DashboardSearchField
            action="/dashboard/techniques"
            label={TECHNIQUE_LABELS.searchPlaceholder}
            placeholder={TECHNIQUE_LABELS.searchPlaceholder}
            defaultValue={query}
            hiddenFields={{ family: familySlug, status: statusFilter }}
          />
          <form action="/dashboard/techniques" className="flex flex-wrap items-center gap-2">
            {query ? <input type="hidden" name="q" value={query} /> : null}
            <select
              name="family"
              defaultValue={familySlug}
              aria-label={TECHNIQUE_LABELS.columns.family}
              className={selectClass}
            >
              <option value="">{TECHNIQUE_LABELS.allFamilies}</option>
              {families.map((item) => (
                <option key={item.id} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
            <select
              name="status"
              defaultValue={statusFilter}
              aria-label={TECHNIQUE_LABELS.columns.status}
              className={selectClass}
            >
              <option value="">{TECHNIQUE_LABELS.allStatuses}</option>
              <option value="PUBLISHED">{TECHNIQUE_LABELS.published}</option>
              <option value="DRAFT">{TECHNIQUE_LABELS.draft}</option>
            </select>
            <Button type="submit" variant="outline" className="h-10 rounded-lg px-4 text-[13px] font-bold">
              اعمال فیلتر
            </Button>
          </form>
          <DashboardCountChip count={rows.length} suffix={TECHNIQUE_LABELS.resultsSuffix} />
        </DashboardToolbar>

        {dbError ? (
          <DashboardEmptyState
            variant="error"
            title={TECHNIQUE_LABELS.dbError}
            hint={TECHNIQUE_LABELS.dbErrorHint}
          />
        ) : rows.length === 0 ? (
          <DashboardEmptyState
            title={TECHNIQUE_LABELS.empty}
            hint={TECHNIQUE_LABELS.emptyHint}
            action={
              hasFilters ? (
                <Button variant="outline" asChild className="h-10 rounded-lg px-4 text-[13px] font-bold">
                  <Link href="/dashboard/techniques">{TECHNIQUE_LABELS.clearFilters}</Link>
                </Button>
              ) : (
                <Button asChild className="h-10 gap-2 rounded-lg px-4 text-[13px] font-bold">
                  <Link href="/dashboard/techniques/new">
                    <Plus className="size-4" aria-hidden="true" />
                    {TECHNIQUE_LABELS.newTechnique}
                  </Link>
                </Button>
              )
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{TECHNIQUE_LABELS.columns.name}</TableHead>
                  <TableHead className="hidden md:table-cell">{TECHNIQUE_LABELS.columns.family}</TableHead>
                  <TableHead className="hidden md:table-cell">{TECHNIQUE_LABELS.columns.belt}</TableHead>
                  <TableHead className="hidden md:table-cell">{TECHNIQUE_LABELS.columns.level}</TableHead>
                  <TableHead>{TECHNIQUE_LABELS.columns.status}</TableHead>
                  <TableHead className="hidden md:table-cell">{TECHNIQUE_LABELS.columns.order}</TableHead>
                  <TableHead className="text-left">{TECHNIQUE_LABELS.columns.actions}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>
                      <span className="block text-sm font-bold text-foreground">{row.name}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {row.korean} · <span dir="ltr">{row.latin}</span>
                      </span>
                    </TableCell>
                    <TableCell className="hidden text-sm md:table-cell">{row.family.name}</TableCell>
                    <TableCell className="hidden text-sm md:table-cell">{row.belt}</TableCell>
                    <TableCell className="hidden text-sm md:table-cell">{row.level}</TableCell>
                    <TableCell>
                      <Badge variant={row.status === "PUBLISHED" ? "default" : "secondary"}>
                        {row.status === "PUBLISHED"
                          ? TECHNIQUE_LABELS.published
                          : TECHNIQUE_LABELS.draft}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden text-sm tabular-nums md:table-cell">{toFaDigits(row.sortOrder)}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        {row.status === "PUBLISHED" ? (
                          <RowActionButton
                            asChild
                            aria-label={TECHNIQUE_LABELS.view}
                            title={TECHNIQUE_LABELS.view}
                          >
                            <Link href={`/techniques/${row.family.slug}/${row.slug}`} target="_blank" rel="noreferrer">
                              <ExternalLink className="size-4" aria-hidden="true" />
                            </Link>
                          </RowActionButton>
                        ) : (
                          <RowActionButton
                            disabled
                            aria-label="پیش نمایش عمومی برای فن پیش نویس فعال نیست"
                            title="فن پیش نویس در سایت عمومی دیده نمی شود"
                          >
                            <ExternalLink className="size-4" aria-hidden="true" />
                          </RowActionButton>
                        )}
                        <RowActionButton
                          asChild
                          aria-label={TECHNIQUE_LABELS.edit}
                          title={TECHNIQUE_LABELS.edit}
                        >
                          <Link href={`/dashboard/techniques/${row.id}/edit`}>
                            <Pencil className="size-4" aria-hidden="true" />
                          </Link>
                        </RowActionButton>
                        <DeleteTechniqueButton id={row.id} />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </Card>
    </div>
  );
}
