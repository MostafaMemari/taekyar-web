"use client";

import { useState, useTransition } from "react";
import { LoaderCircle, Save } from "lucide-react";

import { SeoFieldsGroup } from "@/components/dashboard/shared/seo-fields-group";
import { FieldError } from "@/components/shared/form-controls";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { saveTechniqueFamily } from "@/lib/admin-actions";
import type { TechniqueFamilyFieldErrors, TechniqueFamilyInput } from "@/lib/admin/types";

export function TechniqueFamilyForm({ id, slug, initial }: { id: number; slug: string; initial: TechniqueFamilyInput }) {
  const [fields, setFields] = useState({
    name: initial.name,
    korean: initial.korean,
    group: initial.group,
    description: initial.description,
    sortOrder: String(initial.sortOrder),
    seoTitle: initial.seoTitle ?? "",
    seoDescription: initial.seoDescription ?? "",
    keywords: initial.keywords ?? "",
    canonical: initial.canonical ?? "",
    robotsTags: initial.robotsTags ?? "",
  });
  const [fieldErrors, setFieldErrors] = useState<TechniqueFamilyFieldErrors>({});
  const [isPending, startTransition] = useTransition();

  function setField(key: keyof typeof fields, value: string) {
    setFields((previous) => ({ ...previous, [key]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    startTransition(async () => {
      const result = await saveTechniqueFamily(id, { status: "idle" }, {
        name: fields.name,
        korean: fields.korean,
        group: fields.group,
        description: fields.description,
        sortOrder: Number(fields.sortOrder) || 0,
        seoTitle: fields.seoTitle.trim() || null,
        seoDescription: fields.seoDescription.trim() || null,
        keywords: fields.keywords.trim() || null,
        canonical: fields.canonical.trim() || null,
        robotsTags: fields.robotsTags.trim() || null,
      });
      if (result.status === "error") {
        setFieldErrors(result.fieldErrors ?? {});
        toast({ tone: "error", title: "ذخیره انجام نشد", description: result.message ?? Object.values(result.fieldErrors ?? {}).find(Boolean) });
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-bold">خانواده فن {fields.name}</CardTitle>
          <p className="text-xs leading-5 text-muted-foreground" dir="ltr">/techniques/{slug}</p>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor={`family-${id}-name`} className="text-[13px] font-bold">نام فارسی</Label>
            <Input id={`family-${id}-name`} value={fields.name} aria-invalid={Boolean(fieldErrors.name)} className="h-10 rounded-xl" onChange={(event) => setField("name", event.target.value)} />
            <FieldError errorId={`family-${id}-name-error`} message={fieldErrors.name} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`family-${id}-korean`} className="text-[13px] font-bold">نام کره ای</Label>
            <Input id={`family-${id}-korean`} value={fields.korean} className="h-10 rounded-xl" onChange={(event) => setField("korean", event.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`family-${id}-group`} className="text-[13px] font-bold">گروه</Label>
            <Input id={`family-${id}-group`} value={fields.group} className="h-10 rounded-xl" onChange={(event) => setField("group", event.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`family-${id}-sort`} className="text-[13px] font-bold">ترتیب نمایش</Label>
            <Input id={`family-${id}-sort`} type="number" value={fields.sortOrder} className="h-10 rounded-xl" onChange={(event) => setField("sortOrder", event.target.value)} />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor={`family-${id}-description`} className="text-[13px] font-bold">توضیح خانواده</Label>
            <Textarea id={`family-${id}-description`} value={fields.description} rows={3} aria-invalid={Boolean(fieldErrors.description)} className="rounded-xl leading-7" onChange={(event) => setField("description", event.target.value)} />
            <FieldError errorId={`family-${id}-description-error`} message={fieldErrors.description} />
          </div>
        </CardContent>
      </Card>
      <SeoFieldsGroup
        idPrefix={`family-${id}`}
        values={fields}
        onChange={(key, value) => setField(key === "title" ? "seoTitle" : key === "description" ? "seoDescription" : key, value)}
      />
      <Button type="submit" disabled={isPending} className="h-11 gap-2 rounded-xl px-6 font-bold">
        {isPending ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Save className="size-4" aria-hidden="true" />}
        ذخیره خانواده فن
      </Button>
    </form>
  );
}
