"use client";

import { useState, useTransition } from "react";
import { LoaderCircle, Save } from "lucide-react";

import { CoverImageField, type CoverImageValue } from "@/components/dashboard/shared/cover-image-field";
import { SeoFieldsGroup } from "@/components/dashboard/shared/seo-fields-group";
import { FieldError } from "@/components/shared/form-controls";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { TECHNIQUE_LABELS } from "@/data/dashboard/ui";
import { toast } from "@/hooks/use-toast";
import { saveTechnique } from "@/lib/admin-actions";
import type {
  TechniqueFieldErrors,
  TechniqueInput,
  TechniquePublishStatus,
} from "@/lib/admin/types";

export interface TechniqueFamilyOption {
  id: number;
  name: string;
  slug: string;
}

interface TechniqueFormProps {
  mode: "create" | "edit";
  currentId?: number;
  families: TechniqueFamilyOption[];
  initial: TechniqueInput;
  initialCoverUrl?: string | null;
}

function lines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function parts(line: string): string[] {
  return line.split("|").map((part) => part.trim());
}

export function TechniqueForm({ mode, currentId, families, initial, initialCoverUrl }: TechniqueFormProps) {
  const [fields, setFields] = useState({
    name: initial.name,
    korean: initial.korean,
    latin: initial.latin,
    slug: initial.slug,
    belt: initial.belt,
    level: initial.level,
    uses: initial.uses.join("، "),
    hint: initial.hint,
    summary: initial.summary ?? "",
    imageUrl: initial.image ?? "",
    videoUrl: initial.videoUrl ?? "",
    sortOrder: String(initial.sortOrder),
    phases: initial.phases
      .map((phase) => [phase.title, phase.subtitle ?? "", phase.description].join(" | "))
      .join("\n"),
    steps: initial.steps
      .map((step) => (step.title ? `${step.title} | ${step.description}` : step.description))
      .join("\n"),
    coachPoints: initial.coachPoints.join("\n"),
    mistakes: initial.mistakes
      .map((mistake) =>
        [mistake.title, mistake.description ?? "", mistake.fix, mistake.drill ?? ""].join(" | "),
      )
      .join("\n"),
    dose: initial.dose.map((dose) => `${dose.level} | ${dose.prescription}`).join("\n"),
    combinations: initial.combinations
      .map((combination) =>
        Array.isArray(combination) ? combination.join(" ← ") : combination,
      )
      .join("\n"),
    mastery: initial.mastery.join("\n"),
    seoTitle: initial.seoTitle ?? "",
    seoDescription: initial.seoDescription ?? "",
    keywords: initial.keywords ?? "",
    canonical: initial.canonical ?? "",
    robotsTags: initial.robotsTags ?? "",
    doseMetrics: Array.isArray(initial.extras.doseMetrics) ? initial.extras.doseMetrics.map((item: unknown) => { const metric = item as { value?: unknown; label?: unknown }; return `${String(metric.value ?? "")} | ${String(metric.label ?? "")}`; }).join("\n") : "",
    doseNote: typeof initial.extras.doseNote === "string" ? initial.extras.doseNote : "",
    combinationsNote: typeof initial.extras.combinationsNote === "string" ? initial.extras.combinationsNote : "",
    related: Array.isArray(initial.extras.related) ? initial.extras.related.map((item: unknown) => { const rel = item as { name?: unknown; korean?: unknown; subtitle?: unknown; href?: unknown }; return [rel.name, rel.korean, rel.subtitle, rel.href].map((value) => String(value ?? "")).join(" | "); }).join("\n") : "",
  });
  const [familyId, setFamilyId] = useState(
    initial.familyId > 0 ? String(initial.familyId) : families[0] ? String(families[0].id) : "",
  );
  const [status, setStatus] = useState<TechniquePublishStatus>(initial.status);
  const [coverImage, setCoverImage] = useState<CoverImageValue>({
    key: initial.image ?? null,
    url: initialCoverUrl ?? null,
    alt: initial.imageAlt ?? "",
  });
  const [fieldErrors, setFieldErrors] = useState<TechniqueFieldErrors>({});
  const [isPending, startTransition] = useTransition();

  function setField<K extends keyof typeof fields>(key: K, value: string) {
    setFields((previous) => ({ ...previous, [key]: value }));
  }

  function handleCoverChange(value: CoverImageValue) {
    setCoverImage(value);
    setField("imageUrl", value.key ?? value.url ?? "");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input: TechniqueInput = {
      familyId: Number(familyId),
      name: fields.name,
      korean: fields.korean,
      latin: fields.latin,
      slug: fields.slug,
      belt: fields.belt,
      level: fields.level,
      uses: fields.uses
        .split(/[،,]/)
        .map((use) => use.trim())
        .filter((use) => use.length > 0),
      hint: fields.hint,
      summary: fields.summary.trim() || null,
      image: fields.imageUrl.trim() || coverImage.url,
      imageAlt: coverImage.alt.trim() || null,
      videoUrl: fields.videoUrl.trim() || null,
      phases: lines(fields.phases).map((line) => {
        const [title = "", subtitle = "", ...rest] = parts(line);
        return { title, subtitle: subtitle || undefined, description: rest.join(" | ") };
      }),
      steps: lines(fields.steps).map((line) => {
        const lineParts = parts(line);
        return lineParts.length > 1
          ? { title: lineParts[0], description: lineParts.slice(1).join(" | ") }
          : { description: line };
      }),
      coachPoints: lines(fields.coachPoints),
      mistakes: lines(fields.mistakes).map((line) => {
        const [title = "", description = "", fix = "", drill = ""] = parts(line);
        return {
          title,
          description: description || undefined,
          fix,
          drill: drill || undefined,
        };
      }),
      dose: lines(fields.dose).map((line) => {
        const [level = "", ...rest] = parts(line);
        return { level, prescription: rest.join(" | ") };
      }),
      combinations: lines(fields.combinations).map((line) =>
        line.includes("←") ? line.split("←").map((part) => part.trim()).filter(Boolean) : line,
      ),
      mastery: lines(fields.mastery),
      seoTitle: fields.seoTitle.trim() || null,
      seoDescription: fields.seoDescription.trim() || null,
      keywords: fields.keywords.trim() || null,
      canonical: fields.canonical.trim() || null,
      robotsTags: fields.robotsTags.trim() || null,
      extras: {
        ...initial.extras,
        doseMetrics: lines(fields.doseMetrics).map((line) => { const [value = "", ...rest] = parts(line); return { value, label: rest.join(" | ") }; }).filter((item) => item.value || item.label),
        doseNote: fields.doseNote.trim() || null,
        combinationsNote: fields.combinationsNote.trim() || null,
        related: lines(fields.related).map((line) => { const [name = "", korean = "", subtitle = "", href = ""] = parts(line); return { name, korean, subtitle, href }; }).filter((item) => item.name && item.href),
      },
      sortOrder: Number(fields.sortOrder) || 0,
      status,
    };

    setFieldErrors({});
    startTransition(async () => {
      const result = await saveTechnique(
        mode === "edit" ? (currentId ?? null) : null,
        { status: "idle" },
        input,
      );
      if (result.status === "error") {
        const errors = result.fieldErrors ?? {};
        setFieldErrors(errors);
        toast({
          tone: "error",
          title: TECHNIQUE_LABELS.saveError,
          description: result.message ?? Object.values(errors).find(Boolean) ?? "فیلدهای مشخص شده را بررسی کنید.",
        });
        requestAnimationFrame(() => {
          const invalid = document.querySelector<HTMLElement>('[aria-invalid="true"]');
          invalid?.scrollIntoView({ block: "center", behavior: "smooth" });
          invalid?.focus({ preventScroll: true });
        });
      }
    });
  }

  const textField = (
    key: keyof typeof fields,
    label: string,
    options?: { dir?: "ltr"; type?: string; hint?: string; error?: string; onChange?: (value: string) => void },
  ) => (
    <div className="space-y-1.5">
      <Label htmlFor={`technique-${key}`} className="text-[13px] font-bold">
        {label}
      </Label>
      <Input
        id={`technique-${key}`}
        type={options?.type ?? "text"}
        dir={options?.dir}
        value={fields[key]}
        aria-invalid={Boolean(options?.error)}
        className="h-10 rounded-xl"
        onChange={(event) => { setField(key, event.target.value); options?.onChange?.(event.target.value); }}
      />
      {options?.hint ? <p className="text-xs leading-5 text-muted-foreground">{options.hint}</p> : null}
      <FieldError errorId={`technique-${key}-error`} message={options?.error} />
    </div>
  );

  const areaField = (key: keyof typeof fields, label: string, hint?: string, rows = 5) => (
    <div className="space-y-1.5">
      <Label htmlFor={`technique-${key}`} className="text-[13px] font-bold">
        {label}
      </Label>
      <Textarea
        id={`technique-${key}`}
        value={fields[key]}
        rows={rows}
        className="rounded-xl leading-7"
        onChange={(event) => setField(key, event.target.value)}
      />
      {hint ? <p className="text-xs leading-5 text-muted-foreground">{hint}</p> : null}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid items-start gap-5 lg:grid-cols-3">
        <div className="min-w-0 space-y-5 lg:col-span-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold">{TECHNIQUE_LABELS.sections.basic}</CardTitle>
              <p className="text-xs leading-5 text-muted-foreground">
                {TECHNIQUE_LABELS.sections.basicDescription}
              </p>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              {textField("name", TECHNIQUE_LABELS.fields.name, { error: fieldErrors.name })}
              {textField("korean", TECHNIQUE_LABELS.fields.korean)}
              {textField("latin", TECHNIQUE_LABELS.fields.latin, { dir: "ltr" })}
              {textField("slug", TECHNIQUE_LABELS.fields.slug, {
                dir: "ltr",
                error: fieldErrors.slug,
              })}
              <div className="space-y-1.5">
                <Label className="text-[13px] font-bold">{TECHNIQUE_LABELS.fields.family}</Label>
                <Select value={familyId} onValueChange={setFamilyId}>
                  <SelectTrigger className="h-10 w-full rounded-xl" aria-invalid={Boolean(fieldErrors.familyId)}>
                    <SelectValue placeholder={TECHNIQUE_LABELS.fields.family} />
                  </SelectTrigger>
                  <SelectContent>
                    {families.map((family) => (
                      <SelectItem key={family.id} value={String(family.id)}>
                        {family.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError errorId="technique-family-error" message={fieldErrors.familyId} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[13px] font-bold">{TECHNIQUE_LABELS.fields.status}</Label>
                <Select
                  value={status}
                  onValueChange={(value) => setStatus(value as TechniquePublishStatus)}
                >
                  <SelectTrigger className="h-10 w-full rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PUBLISHED">{TECHNIQUE_LABELS.published}</SelectItem>
                    <SelectItem value="DRAFT">{TECHNIQUE_LABELS.draft}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {textField("belt", TECHNIQUE_LABELS.fields.belt)}
              {textField("level", TECHNIQUE_LABELS.fields.level)}
              {textField("uses", TECHNIQUE_LABELS.fields.uses, { hint: TECHNIQUE_LABELS.fields.usesHint })}
              {textField("sortOrder", TECHNIQUE_LABELS.fields.sortOrder, { type: "number" })}
              <div className="sm:col-span-2">{areaField("hint", TECHNIQUE_LABELS.fields.hint, undefined, 3)}</div>
              <div className="sm:col-span-2">
                {areaField("summary", TECHNIQUE_LABELS.fields.summary, undefined, 4)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold">{TECHNIQUE_LABELS.sections.content}</CardTitle>
              <p className="text-xs leading-5 text-muted-foreground">
                {TECHNIQUE_LABELS.sections.contentDescription}
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              {areaField("phases", TECHNIQUE_LABELS.fields.phases, TECHNIQUE_LABELS.fields.phasesHint, 6)}
              {areaField("steps", TECHNIQUE_LABELS.fields.steps, TECHNIQUE_LABELS.fields.stepsHint, 7)}
              {areaField("coachPoints", TECHNIQUE_LABELS.fields.coachPoints, undefined, 6)}
              {areaField("mistakes", TECHNIQUE_LABELS.fields.mistakes, TECHNIQUE_LABELS.fields.mistakesHint, 7)}
              {areaField("dose", TECHNIQUE_LABELS.fields.dose, TECHNIQUE_LABELS.fields.doseHint, 4)}
              {areaField(
                "combinations",
                TECHNIQUE_LABELS.fields.combinations,
                TECHNIQUE_LABELS.fields.combinationsHint,
                4,
              )}
              {areaField("mastery", TECHNIQUE_LABELS.fields.mastery, undefined, 5)}
              {areaField("doseMetrics", "شاخص های دوز تمرین", "هر خط: مقدار | برچسب", 4)}
              {areaField("doseNote", "یادداشت دوز تمرین", undefined, 3)}
              {areaField("combinationsNote", "یادداشت ترکیب ها", undefined, 3)}
              {areaField("related", "فن های مرتبط", "هر خط: نام | نام کره ای | توضیح کوتاه | نشانی صفحه", 5)}
            </CardContent>
          </Card>
          <SeoFieldsGroup
            idPrefix="technique"
            values={fields}
            onChange={(key, value) => setField(key === "title" ? "seoTitle" : key === "description" ? "seoDescription" : key, value)}
          />
        </div>

        <div className="min-w-0 space-y-5">
          <CoverImageField
            value={coverImage}
            onChange={handleCoverChange}
            labels={{
              title: TECHNIQUE_LABELS.sections.media,
              description: TECHNIQUE_LABELS.sections.mediaDescription,
            }}
          />
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold">نشانی عکس و ویدیو</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {textField("imageUrl", TECHNIQUE_LABELS.fields.imageUrl, {
                dir: "ltr",
                onChange: (value) =>
                  setCoverImage((previous) => ({
                    key: value.trim() || null,
                    url: value.trim() || null,
                    alt: previous.alt,
                  })),
              })}
              {textField("videoUrl", TECHNIQUE_LABELS.fields.videoUrl, { dir: "ltr" })}
            </CardContent>
          </Card>
          <Button type="submit" disabled={isPending} className="h-11 w-full gap-2 rounded-xl font-bold">
            {isPending ? (
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="size-4" aria-hidden="true" />
            )}
            {isPending ? TECHNIQUE_LABELS.saving : TECHNIQUE_LABELS.save}
          </Button>
        </div>
      </div>
    </form>
  );
}
