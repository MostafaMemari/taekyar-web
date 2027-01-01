"use client";

import { useState, useTransition } from "react";
import { LoaderCircle, Plus, Save, Trash2 } from "lucide-react";

import { ConfirmDialog } from "@/components/dashboard/shared/confirm-dialog";
import { SeoFieldsGroup } from "@/components/dashboard/shared/seo-fields-group";
import { FieldError } from "@/components/shared/form-controls";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { deleteBelt, saveBelt } from "@/lib/admin-actions";
import type { BeltFieldErrors, BeltInput } from "@/lib/admin/types";

const CONDITION_ICON_OPTIONS = [
  { value: "form", label: "فرم" },
  { value: "time", label: "زمان" },
  { value: "age", label: "سن" },
  { value: "exam", label: "آزمون" },
];

export function BeltForm({ id, initial }: { id: number | null; initial: BeltInput }) {
  const isNew = id === null;
  const formKey = isNew ? "new" : String(id);
  const [fields, setFields] = useState({
    slug: initial.slug,
    name: initial.name,
    color: initial.color,
    poomsae: initial.poomsae,
    goal: initial.goal,
    tags: initial.tags.join("\n"),
    beltValues: initial.beltValues.join("\n"),
    learningPathTitle: initial.learningPathTitle,
    learningPathDescription: initial.learningPathDescription,
    sortOrder: String(initial.sortOrder),
    seoTitle: initial.seoTitle ?? "",
    seoDescription: initial.seoDescription ?? "",
    keywords: initial.keywords ?? "",
    canonical: initial.canonical ?? "",
    robotsTags: initial.robotsTags ?? "",
  });
  const [conditions, setConditions] = useState(initial.conditions);
  const [faq, setFaq] = useState(initial.faq);
  const [fieldErrors, setFieldErrors] = useState<BeltFieldErrors>({});
  const [isPending, startTransition] = useTransition();

  function setField(key: keyof typeof fields, value: string) {
    setFields((previous) => ({ ...previous, [key]: value }));
  }

  function lines(value: string): string[] {
    return value.split("\n").map((line) => line.trim()).filter(Boolean);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    startTransition(async () => {
      const result = await saveBelt(id, { status: "idle" }, {
        slug: fields.slug,
        name: fields.name,
        color: fields.color,
        poomsae: fields.poomsae,
        goal: fields.goal,
        tags: lines(fields.tags),
        beltValues: lines(fields.beltValues),
        conditions,
        learningPathTitle: fields.learningPathTitle,
        learningPathDescription: fields.learningPathDescription,
        faq,
        sortOrder: Number(fields.sortOrder) || 0,
        seoTitle: fields.seoTitle.trim() || null,
        seoDescription: fields.seoDescription.trim() || null,
        keywords: fields.keywords.trim() || null,
        canonical: fields.canonical.trim() || null,
        robotsTags: fields.robotsTags.trim() || null,
      });
      if (result.status === "error") {
        setFieldErrors(result.fieldErrors ?? {});
        toast({
          tone: "error",
          title: "ذخیره انجام نشد",
          description: result.message ?? Object.values(result.fieldErrors ?? {}).find(Boolean),
        });
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-bold">
            {isNew ? "افزودن کمربند تازه" : `کمربند ${fields.name || initial.name}`}
          </CardTitle>
          {fields.slug ? <p className="text-xs leading-5 text-muted-foreground" dir="ltr">/belts/{fields.slug}</p> : null}
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor={`belt-${formKey}-name`} className="text-[13px] font-bold">نام کمربند</Label>
            <Input id={`belt-${formKey}-name`} value={fields.name} aria-invalid={Boolean(fieldErrors.name)} className="h-10 rounded-xl" onChange={(event) => setField("name", event.target.value)} />
            <FieldError errorId={`belt-${formKey}-name-error`} message={fieldErrors.name} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`belt-${formKey}-slug`} className="text-[13px] font-bold">نامک (slug)</Label>
            <Input id={`belt-${formKey}-slug`} dir="ltr" value={fields.slug} placeholder="white" aria-invalid={Boolean(fieldErrors.slug)} className="h-10 rounded-xl text-left" onChange={(event) => setField("slug", event.target.value)} />
            <FieldError errorId={`belt-${formKey}-slug-error`} message={fieldErrors.slug} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`belt-${formKey}-color`} className="text-[13px] font-bold">رنگ کمربند</Label>
            <div className="flex items-center gap-2">
              <Input id={`belt-${formKey}-color`} type="color" value={fields.color} aria-invalid={Boolean(fieldErrors.color)} className="h-10 w-16 rounded-xl p-1" onChange={(event) => setField("color", event.target.value)} />
              <Input dir="ltr" value={fields.color} aria-label="کد رنگ کمربند" className="h-10 rounded-xl text-left" onChange={(event) => setField("color", event.target.value)} />
            </div>
            <FieldError errorId={`belt-${formKey}-color-error`} message={fieldErrors.color} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`belt-${formKey}-sort`} className="text-[13px] font-bold">ترتیب نمایش</Label>
            <Input id={`belt-${formKey}-sort`} type="number" value={fields.sortOrder} className="h-10 rounded-xl" onChange={(event) => setField("sortOrder", event.target.value)} />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor={`belt-${formKey}-poomsae`} className="text-[13px] font-bold">فرم یا پومسه این مرحله</Label>
            <Input id={`belt-${formKey}-poomsae`} value={fields.poomsae} aria-invalid={Boolean(fieldErrors.poomsae)} className="h-10 rounded-xl" onChange={(event) => setField("poomsae", event.target.value)} />
            <FieldError errorId={`belt-${formKey}-poomsae-error`} message={fieldErrors.poomsae} />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor={`belt-${formKey}-goal`} className="text-[13px] font-bold">توضیح کمربند</Label>
            <Textarea id={`belt-${formKey}-goal`} value={fields.goal} rows={4} aria-invalid={Boolean(fieldErrors.goal)} className="rounded-xl leading-7" onChange={(event) => setField("goal", event.target.value)} />
            <FieldError errorId={`belt-${formKey}-goal-error`} message={fieldErrors.goal} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`belt-${formKey}-tags`} className="text-[13px] font-bold">برچسب فرم یا پومسه</Label>
            <Textarea id={`belt-${formKey}-tags`} value={fields.tags} rows={3} className="rounded-xl leading-7" onChange={(event) => setField("tags", event.target.value)} />
            <p className="text-xs leading-5 text-muted-foreground">هر برچسب در یک خط؛ مثلا تگوک ایل جانگ.</p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`belt-${formKey}-values`} className="text-[13px] font-bold">مقادیر کمربند فن ها</Label>
            <Textarea id={`belt-${formKey}-values`} value={fields.beltValues} rows={3} className="rounded-xl leading-7" onChange={(event) => setField("beltValues", event.target.value)} />
            <p className="text-xs leading-5 text-muted-foreground">هر مقدار در یک خط؛ فن هایی که کمربندشان با این مقدارها یکی است در این مرحله نشان داده می شوند.</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-bold">شرط های سن، زمان و آزمون</CardTitle>
          <p className="text-xs leading-5 text-muted-foreground">این کارت ها در صفحه کمربند با عنوان شرط های این مرحله در یک نگاه نشان داده می شوند.</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {conditions.map((condition, index) => (
            <div key={index} className="grid gap-3 rounded-xl border border-border p-3 sm:grid-cols-[150px_1fr_1.4fr_auto]">
              <div className="space-y-1.5">
                <Label className="text-[13px] font-bold">نوع شرط</Label>
                <Select value={condition.icon} onValueChange={(value) => setConditions((previous) => previous.map((item, itemIndex) => itemIndex === index ? { ...item, icon: value } : item))}>
                  <SelectTrigger className="h-10 w-full rounded-xl"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CONDITION_ICON_OPTIONS.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-[13px] font-bold">عنوان شرط</Label>
                <Input value={condition.value} className="h-10 rounded-xl" onChange={(event) => setConditions((previous) => previous.map((item, itemIndex) => itemIndex === index ? { ...item, value: event.target.value } : item))} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[13px] font-bold">توضیح شرط</Label>
                <Input value={condition.label} className="h-10 rounded-xl" onChange={(event) => setConditions((previous) => previous.map((item, itemIndex) => itemIndex === index ? { ...item, label: event.target.value } : item))} />
              </div>
              <Button type="button" variant="ghost" size="icon" className="mt-6 size-10 rounded-xl text-destructive" aria-label="حذف شرط" onClick={() => setConditions((previous) => previous.filter((_, itemIndex) => itemIndex !== index))}>
                <Trash2 className="size-4" aria-hidden="true" />
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" className="h-10 gap-2 rounded-xl font-bold" onClick={() => setConditions((previous) => [...previous, { icon: "form", value: "", label: "" }])}>
            <Plus className="size-4" aria-hidden="true" />
            افزودن شرط
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-sm font-bold">مسیر یادگیری</CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <div className="space-y-1.5">
            <Label htmlFor={`belt-${formKey}-path-title`} className="text-[13px] font-bold">عنوان مسیر یادگیری</Label>
            <Input id={`belt-${formKey}-path-title`} value={fields.learningPathTitle} aria-invalid={Boolean(fieldErrors.learningPathTitle)} className="h-10 rounded-xl" onChange={(event) => setField("learningPathTitle", event.target.value)} />
            <FieldError errorId={`belt-${formKey}-path-title-error`} message={fieldErrors.learningPathTitle} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`belt-${formKey}-path-description`} className="text-[13px] font-bold">توضیح مسیر یادگیری</Label>
            <Textarea id={`belt-${formKey}-path-description`} value={fields.learningPathDescription} rows={4} aria-invalid={Boolean(fieldErrors.learningPathDescription)} className="rounded-xl leading-7" onChange={(event) => setField("learningPathDescription", event.target.value)} />
            <FieldError errorId={`belt-${formKey}-path-description-error`} message={fieldErrors.learningPathDescription} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3"><CardTitle className="text-sm font-bold">پرسش های رایج</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {faq.map((entry, index) => (
            <div key={index} className="grid gap-3 rounded-xl border border-border p-3">
              <div className="space-y-1.5">
                <Label className="text-[13px] font-bold">پرسش</Label>
                <Input value={entry.question} className="h-10 rounded-xl" onChange={(event) => setFaq((previous) => previous.map((item, itemIndex) => itemIndex === index ? { ...item, question: event.target.value } : item))} />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[13px] font-bold">پاسخ</Label>
                <Textarea value={entry.answer} rows={3} className="rounded-xl leading-7" onChange={(event) => setFaq((previous) => previous.map((item, itemIndex) => itemIndex === index ? { ...item, answer: event.target.value } : item))} />
              </div>
              <Button type="button" variant="ghost" className="h-10 w-fit gap-2 rounded-xl font-bold text-destructive" onClick={() => setFaq((previous) => previous.filter((_, itemIndex) => itemIndex !== index))}>
                <Trash2 className="size-4" aria-hidden="true" />
                حذف پرسش
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" className="h-10 gap-2 rounded-xl font-bold" onClick={() => setFaq((previous) => [...previous, { question: "", answer: "" }])}>
            <Plus className="size-4" aria-hidden="true" />
            افزودن پرسش
          </Button>
        </CardContent>
      </Card>

      <SeoFieldsGroup
        idPrefix={`belt-${formKey}`}
        values={fields}
        onChange={(key, value) => setField(key === "title" ? "seoTitle" : key === "description" ? "seoDescription" : key, value)}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={isPending} className="h-11 gap-2 rounded-xl px-6 font-bold">
          {isPending ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : isNew ? <Plus className="size-4" aria-hidden="true" /> : <Save className="size-4" aria-hidden="true" />}
          {isNew ? "افزودن کمربند" : "ذخیره کمربند"}
        </Button>
        {!isNew ? (
          <ConfirmDialog
            destructive
            title="حذف کمربند"
            description={`کمربند ${initial.name} برای همیشه حذف شود؟ صفحه عمومی آن هم از دسترس خارج می شود.`}
            confirmLabel="حذف کمربند"
            onConfirm={async () => {
              const result = await deleteBelt(id);
              toast({ tone: result.ok ? "success" : "error", title: result.ok ? "کمربند حذف شد" : "کمربند حذف نشد", description: result.message });
              if (result.ok) window.location.reload();
              return result.ok;
            }}
            trigger={
              <Button type="button" variant="destructive" className="h-11 gap-2 rounded-xl px-6 font-bold">
                <Trash2 className="size-4" aria-hidden="true" />
                حذف کمربند
              </Button>
            }
          />
        ) : null}
      </div>
    </form>
  );
}
