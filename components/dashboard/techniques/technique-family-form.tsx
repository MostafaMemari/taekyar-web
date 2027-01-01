"use client";

import { useState, useTransition } from "react";
import { LoaderCircle, Plus, Save, Trash2 } from "lucide-react";

import { CoverImageField, type CoverImageValue } from "@/components/dashboard/shared/cover-image-field";
import { ConfirmDialog } from "@/components/dashboard/shared/confirm-dialog";
import { SeoFieldsGroup } from "@/components/dashboard/shared/seo-fields-group";
import { FieldError } from "@/components/shared/form-controls";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { deleteTechniqueFamily, saveTechniqueFamily } from "@/lib/admin-actions";
import type { TechniqueFamilyFieldErrors, TechniqueFamilyInput } from "@/lib/admin/types";
import { toFaDigits } from "@/lib/utils";

interface TechniqueFamilyFormProps {
  id: number | null;
  initial: TechniqueFamilyInput;
  initialImageUrl?: string | null;
  techniqueCount?: number;
}

export function TechniqueFamilyForm({
  id,
  initial,
  initialImageUrl = null,
  techniqueCount = 0,
}: TechniqueFamilyFormProps) {
  const isNew = id === null;
  const formKey = isNew ? "new" : String(id);
  const [fields, setFields] = useState({
    slug: initial.slug,
    name: initial.name,
    korean: initial.korean,
    group: initial.group,
    description: initial.description,
    videoUrl: initial.videoUrl ?? "",
    sortOrder: String(initial.sortOrder),
    seoTitle: initial.seoTitle ?? "",
    seoDescription: initial.seoDescription ?? "",
    keywords: initial.keywords ?? "",
    canonical: initial.canonical ?? "",
    robotsTags: initial.robotsTags ?? "",
  });
  const [coverImage, setCoverImage] = useState<CoverImageValue>({
    key: initial.image ?? null,
    url: initialImageUrl,
    alt: initial.imageAlt ?? "",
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
        slug: fields.slug,
        name: fields.name,
        korean: fields.korean,
        group: fields.group,
        description: fields.description,
        image: coverImage.key,
        imageAlt: coverImage.alt.trim() || null,
        videoUrl: fields.videoUrl.trim() || null,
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
            {isNew ? "افزودن خانواده فن تازه" : `خانواده فن ${fields.name || initial.name}`}
          </CardTitle>
          {fields.slug ? (
            <p className="text-xs leading-5 text-muted-foreground" dir="ltr">
              /techniques/{fields.slug}
            </p>
          ) : null}
          {!isNew && techniqueCount > 0 ? (
            <p className="text-xs leading-6 font-bold text-destructive">
              این خانواده {toFaDigits(techniqueCount)} فن دارد؛ تا وقتی فن دارد حذف نمی شود. اول فن های آن را حذف کنید یا به خانواده دیگری ببرید.
            </p>
          ) : null}
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor={`family-${formKey}-name`} className="text-[13px] font-bold">نام فارسی</Label>
            <Input id={`family-${formKey}-name`} value={fields.name} aria-invalid={Boolean(fieldErrors.name)} className="h-10 rounded-xl" onChange={(event) => setField("name", event.target.value)} />
            <FieldError errorId={`family-${formKey}-name-error`} message={fieldErrors.name} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`family-${formKey}-slug`} className="text-[13px] font-bold">نامک (slug)</Label>
            <Input id={`family-${formKey}-slug`} dir="ltr" value={fields.slug} placeholder="new-family" aria-invalid={Boolean(fieldErrors.slug)} className="h-10 rounded-xl text-left" onChange={(event) => setField("slug", event.target.value)} />
            <p className="text-xs leading-5 text-muted-foreground">فقط حروف انگلیسی کوچک، عدد و خط تیره؛ نشانی صفحه خانواده با همین نامک ساخته می شود.</p>
            <FieldError errorId={`family-${formKey}-slug-error`} message={fieldErrors.slug} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`family-${formKey}-korean`} className="text-[13px] font-bold">نام کره ای</Label>
            <Input id={`family-${formKey}-korean`} value={fields.korean} className="h-10 rounded-xl" onChange={(event) => setField("korean", event.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`family-${formKey}-group`} className="text-[13px] font-bold">گروه</Label>
            <Input id={`family-${formKey}-group`} value={fields.group} className="h-10 rounded-xl" onChange={(event) => setField("group", event.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`family-${formKey}-sort`} className="text-[13px] font-bold">ترتیب نمایش</Label>
            <Input id={`family-${formKey}-sort`} type="number" value={fields.sortOrder} className="h-10 rounded-xl" onChange={(event) => setField("sortOrder", event.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor={`family-${formKey}-video`} className="text-[13px] font-bold">لینک فیلم هیرو</Label>
            <Input id={`family-${formKey}-video`} dir="ltr" type="url" value={fields.videoUrl} placeholder="https://..." aria-invalid={Boolean(fieldErrors.videoUrl)} className="h-10 rounded-xl text-left" onChange={(event) => setField("videoUrl", event.target.value)} />
            <p className="text-xs leading-5 text-muted-foreground">اگر لینک فیلم بگذارید، در هیروی صفحه خانواده به جای عکس پیش فرض فیلم نشان داده می شود.</p>
            <FieldError errorId={`family-${formKey}-video-error`} message={fieldErrors.videoUrl} />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor={`family-${formKey}-description`} className="text-[13px] font-bold">توضیح خانواده</Label>
            <Textarea id={`family-${formKey}-description`} value={fields.description} rows={3} aria-invalid={Boolean(fieldErrors.description)} className="rounded-xl leading-7" onChange={(event) => setField("description", event.target.value)} />
            <FieldError errorId={`family-${formKey}-description-error`} message={fieldErrors.description} />
          </div>
        </CardContent>
      </Card>
      <CoverImageField
        idPrefix={`family-${formKey}-image`}
        value={coverImage}
        onChange={setCoverImage}
        labels={{
          title: "عکس هیروی خانواده",
          description: "عکس را از کتابخانه رسانه انتخاب کنید یا همان جا آپلود کنید؛ اگر عکسی انتخاب نشود، عکس پیش فرض خانواده در سایت نشان داده می شود.",
          select: "انتخاب عکس هیرو از کتابخانه رسانه یا آپلود",
          change: "تغییر عکس هیرو",
          remove: "حذف عکس هیرو",
          dialogTitle: "کتابخانه رسانه",
          insert: "انتخاب این عکس",
          altLabel: "متن جایگزین عکس هیرو",
          altPlaceholder: "توضیح کوتاه عکس برای دسترس پذیری و سئو",
          fallbackAlt: "عکس هیروی خانواده فن",
        }}
      />
      <SeoFieldsGroup
        idPrefix={`family-${formKey}`}
        values={fields}
        onChange={(key, value) => setField(key === "title" ? "seoTitle" : key === "description" ? "seoDescription" : key, value)}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={isPending} className="h-11 gap-2 rounded-xl px-6 font-bold">
          {isPending ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : isNew ? <Plus className="size-4" aria-hidden="true" /> : <Save className="size-4" aria-hidden="true" />}
          {isNew ? "افزودن خانواده فن" : "ذخیره خانواده فن"}
        </Button>
        {!isNew ? (
          <ConfirmDialog
            destructive
            title="حذف خانواده فن"
            description={
              techniqueCount > 0
                ? `خانواده ${initial.name} حذف نمی شود؛ هنوز ${toFaDigits(techniqueCount)} فن دارد. اول فن های آن را حذف کنید یا به خانواده دیگری ببرید.`
                : `خانواده ${initial.name} برای همیشه حذف شود؟ صفحه عمومی آن هم از دسترس خارج می شود.`
            }
            confirmLabel="حذف خانواده"
            onConfirm={async () => {
              const result = await deleteTechniqueFamily(id);
              toast({
                tone: result.ok ? "success" : "error",
                title: result.ok ? "خانواده حذف شد" : "خانواده حذف نشد",
                description: result.message,
              });
              if (result.ok) window.location.reload();
              return result.ok;
            }}
            trigger={
              <Button type="button" variant="destructive" className="h-11 gap-2 rounded-xl px-6 font-bold">
                <Trash2 className="size-4" aria-hidden="true" />
                حذف خانواده
              </Button>
            }
          />
        ) : null}
      </div>
    </form>
  );
}
