"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TECHNIQUE_LABELS } from "@/data/dashboard/techniques";

const ALL_VALUE = "__all__";

export function TechniqueFilterForm({
  query,
  familySlug,
  statusFilter,
  families,
}: {
  query: string;
  familySlug: string;
  statusFilter: string;
  families: { id: number; name: string; slug: string }[];
}) {
  const [family, setFamily] = useState(familySlug || ALL_VALUE);
  const [status, setStatus] = useState(statusFilter || ALL_VALUE);

  return (
    <form action="/dashboard/techniques" className="flex flex-wrap items-center gap-2">
      {query ? <input type="hidden" name="q" value={query} /> : null}
      <input type="hidden" name="family" value={family === ALL_VALUE ? "" : family} />
      <input type="hidden" name="status" value={status === ALL_VALUE ? "" : status} />
      <Select dir="rtl" value={family} onValueChange={setFamily}>
        <SelectTrigger
          aria-label={TECHNIQUE_LABELS.columns.family}
          className="h-10 min-w-40 rounded-lg bg-background px-3 text-sm font-medium"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent dir="rtl" position="popper" className="theme-admin">
          <SelectItem value={ALL_VALUE}>{TECHNIQUE_LABELS.allFamilies}</SelectItem>
          {families.map((item) => (
            <SelectItem key={item.id} value={item.slug}>
              {item.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select dir="rtl" value={status} onValueChange={setStatus}>
        <SelectTrigger
          aria-label={TECHNIQUE_LABELS.columns.status}
          className="h-10 min-w-36 rounded-lg bg-background px-3 text-sm font-medium"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent dir="rtl" position="popper" className="theme-admin">
          <SelectItem value={ALL_VALUE}>{TECHNIQUE_LABELS.allStatuses}</SelectItem>
          <SelectItem value="PUBLISHED">{TECHNIQUE_LABELS.published}</SelectItem>
          <SelectItem value="DRAFT">{TECHNIQUE_LABELS.draft}</SelectItem>
        </SelectContent>
      </Select>
      <Button type="submit" variant="outline" className="h-10 rounded-lg px-4 text-[13px] font-bold">
        اعمال فیلتر
      </Button>
    </form>
  );
}
