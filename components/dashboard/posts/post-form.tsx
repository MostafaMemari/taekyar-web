"use client";

import { useState, useTransition } from "react";

import { toast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { POST_FORM_LABELS } from "@/data/dashboard/ui";
import { createPost, updatePost } from "@/lib/admin-actions";
import type { FaqInput, PostFieldErrors, PostInput } from "@/lib/admin/types";
import { parsePostHtml } from "@/lib/blog/post-content";
import { RichContentEditor } from "./rich-content-editor";
import { CoverImageField, type CoverImageValue } from "@/components/dashboard/shared/cover-image-field";
import { MainInfoFields } from "./post-form/form-fields";
import { PostFaqEditor } from "./post-form/post-faq-editor";
import { PostSidebarFields } from "./post-form/post-sidebar-fields";
import { SeoFields } from "./post-form/seo-fields";
import { ArticleExtrasFields } from "./post-form/article-extras-fields";
import type { FieldDraft } from "./post-form/types";

interface PostFormProps {
  mode: "create" | "edit";
  initial: PostInput;
  initialCoverUrl?: string | null;
  currentSlug?: string;
  categories: Array<{ id: number; name: string; depth: number }>;
  tags: Array<{ id: number; name: string }>;
}

export function PostForm({ mode, initial, initialCoverUrl, currentSlug, categories, tags }: PostFormProps) {
  const [fields, setFields] = useState<FieldDraft>({
    title: initial.title,
    slug: initial.slug,
    excerpt: initial.excerpt ?? "",
    readTimeMinutes: initial.readTimeMinutes === null ? "" : String(initial.readTimeMinutes),
    seoTitle: initial.seoTitle ?? "",
    seoDescription: initial.seoDescription ?? "",
    keywords: initial.keywords ?? "",
    canonical: initial.canonical ?? "",
    robotsTags: initial.robotsTags ?? "",
    quickSummary: initial.quickSummary ?? "",
    coachTip: initial.coachTip ?? "",
    keyPoints: initial.keyPoints.join("\n"),
    safetyNote: initial.safetyNote ?? "",
    practicePlan: initial.practicePlan ?? "",
  });
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>(initial.categoryIds);
  const [selectedTagIds, setSelectedTagIds] = useState<number[]>(initial.tagIds);
  const [coverImage, setCoverImage] = useState<CoverImageValue>({
    key: initial.coverImage ?? null,
    url: initialCoverUrl ?? null,
    alt: initial.coverImageAlt ?? "",
  });
  const [content, setContent] = useState<string>(parsePostHtml(initial.content));
  const [faqs, setFaqs] = useState<FaqInput[]>(initial.faqs ?? []);
  const [isPending, startTransition] = useTransition();
  const [fieldErrors, setFieldErrors] = useState<PostFieldErrors>({});

  function setField<K extends keyof FieldDraft>(key: K, value: FieldDraft[K]) {
    setFields((previous) => ({ ...previous, [key]: value }));
  }

  function toggleCategory(id: number) {
    setSelectedCategoryIds((previous) =>
      previous.includes(id) ? previous.filter((categoryId) => categoryId !== id) : [...previous, id],
    );
  }

  function toggleTag(id: number) {
    setSelectedTagIds((previous) =>
      previous.includes(id) ? previous.filter((tagId) => tagId !== id) : [...previous, id],
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const intent = submitter?.getAttribute("value");
    const status = intent === "draft" ? "DRAFT" : intent === "publish" ? "PUBLISHED" : initial.status;

    const input: PostInput = {
      title: fields.title,
      slug: fields.slug.trim(),
      excerpt: fields.excerpt.trim() || null,
      categoryIds: selectedCategoryIds,
      tagIds: selectedTagIds,
      readTimeMinutes: fields.readTimeMinutes.trim() === "" ? null : Number(fields.readTimeMinutes),
      content,
      coverImage: coverImage.key,
      coverImageAlt: coverImage.alt.trim() || null,
      seoTitle: fields.seoTitle.trim() || null,
      seoDescription: fields.seoDescription.trim() || null,
      keywords: fields.keywords.trim() || null,
      canonical: fields.canonical.trim() || null,
      robotsTags: fields.robotsTags.trim() || null,
      quickSummary: fields.quickSummary.trim() || null,
      coachTip: fields.coachTip.trim() || null,
      keyPoints: fields.keyPoints.split("\n").map((item) => item.trim()).filter(Boolean),
      safetyNote: fields.safetyNote.trim() || null,
      practicePlan: fields.practicePlan.trim() || null,
      status,
      faqs: mode === "create" ? faqs : undefined,
    };

    setFieldErrors({});
    startTransition(async () => {
      const result =
        mode === "edit"
          ? await updatePost({ status: "idle" }, { ...input, currentSlug: currentSlug ?? "" })
          : await createPost({ status: "idle" }, input);

      if (result.status === "error") {
        const errors = result.fieldErrors ?? {};
        setFieldErrors(errors);
        toast({
          tone: "error",
          title: POST_FORM_LABELS.errorToastTitle,
          description: result.message ?? Object.values(errors).find(Boolean) ?? POST_FORM_LABELS.error,
        });
        requestAnimationFrame(() => {
          document.querySelector<HTMLElement>('[aria-invalid="true"]')?.scrollIntoView({ block: "center", behavior: "smooth" });
          document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus({ preventScroll: true });
        });
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid items-start gap-5 lg:grid-cols-3">
        <div className="order-1 min-w-0 space-y-5 lg:col-span-2">
          <MainInfoFields fields={fields} onFieldChange={setField} fieldErrors={fieldErrors} />
          <RichContentEditor initialContent={content} onChange={setContent} error={fieldErrors.content} />
          <ArticleExtrasFields fields={fields} onFieldChange={setField} />
          {mode === "create" ? (
            <PostFaqEditor mode="create" value={faqs} onChange={setFaqs} />
          ) : (
            <PostFaqEditor mode="edit" postSlug={currentSlug ?? ""} initialFaqs={initial.faqs ?? []} />
          )}
        </div>

        <aside
          aria-label={POST_FORM_LABELS.sidebarAriaLabel}
          className="order-2 min-w-0 space-y-5 lg:sticky lg:top-6 lg:col-span-1 lg:max-h-[calc(100vh-3rem)] lg:self-start lg:overflow-y-auto lg:pb-1"
        >
          <CoverImageField
            value={coverImage}
            onChange={setCoverImage}
            error={fieldErrors.coverImage}
            altError={fieldErrors.coverImageAlt}
          />
          <PostSidebarFields
            categories={categories}
            selectedCategoryIds={selectedCategoryIds}
            onToggleCategory={toggleCategory}
            tags={tags}
            selectedTagIds={selectedTagIds}
            onToggleTag={toggleTag}
          />
        </aside>

        <div className="order-3 min-w-0 lg:col-span-2">
          <SeoFields fields={fields} onFieldChange={setField} fieldErrors={fieldErrors} />
        </div>
      </div>

      <Separator className="bg-border/60" />

      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="submit"
          name="intent"
          value="publish"
          disabled={isPending}
          aria-busy={isPending}
          className="h-10 gap-2 rounded-lg px-6 text-[13px] font-bold"
        >
          {isPending
            ? POST_FORM_LABELS.saving
            : mode === "edit"
              ? initial.status === "DRAFT"
                ? POST_FORM_LABELS.submitPublishUpdate
                : POST_FORM_LABELS.submitUpdate
              : POST_FORM_LABELS.submitCreate}
        </Button>
        <Button
          type="submit"
          name="intent"
          value="draft"
          disabled={isPending}
          aria-busy={isPending}
          variant="outline"
          className="h-10 gap-2 rounded-lg border-border bg-card px-5 text-[13px] font-bold text-foreground hover:bg-muted hover:text-foreground"
        >
          {mode === "edit" ? POST_FORM_LABELS.submitDraftUpdate : POST_FORM_LABELS.submitDraftCreate}
        </Button>
      </div>
    </form>
  );
}
