"use client";

import { useRef, useState } from "react";
import { Mail, Send } from "lucide-react";

import { FORM_LABELS, SUBJECT_OPTIONS, type ContactMessageDraft } from "@/data/contact";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SubmissionSuccess } from "./submission-success";
import {
  EMPTY_CONTACT_DRAFT,
  buildMailtoLink,
  validateContactDraft,
  type ContactDraftErrors,
} from "@/lib/contact-submission";

function FieldShell({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="contact-field">
      <label htmlFor={id} className="contact-label">
        {label}
        <span aria-hidden="true" className="contact-required">*</span>
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="contact-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function fieldProps(id: string, error?: string) {
  return {
    id,
    "aria-invalid": Boolean(error),
    ...(error ? { "aria-describedby": `${id}-error` } : {}),
    className: "contact-input",
  };
}

export function ContactForm({ initialSubject }: { initialSubject?: string }) {
  const [draft, setDraft] = useState<ContactMessageDraft>(() => ({
    ...EMPTY_CONTACT_DRAFT,
    subject: SUBJECT_OPTIONS.includes(initialSubject as (typeof SUBJECT_OPTIONS)[number])
      ? (initialSubject as (typeof SUBJECT_OPTIONS)[number])
      : EMPTY_CONTACT_DRAFT.subject,
  }));
  const [errors, setErrors] = useState<ContactDraftErrors>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function handleFieldChange<Key extends keyof ContactMessageDraft>(
    key: Key,
    value: ContactMessageDraft[Key]
  ) {
    setDraft((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContactDraft(draft);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => {
        formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      });
      return;
    }
    window.location.href = buildMailtoLink(draft);
    setSent(true);
  }

  function handleReset() {
    setDraft((previous) => ({ ...EMPTY_CONTACT_DRAFT, subject: previous.subject }));
    setErrors({});
    setSent(false);
  }

  return (
    <section aria-labelledby="contact-form-title" className="contact-panel">
      <div className="contact-panel-head">
        <span className="contact-panel-icon" aria-hidden="true">
          <Mail className="size-5" />
        </span>
        <div>
          <h2 id="contact-form-title">{FORM_LABELS.legend}</h2>
          <p>موضوع را انتخاب کن و پیامت را بنویس؛ پاسخ به ایمیلی که وارد می کنی ارسال می شود.</p>
        </div>
      </div>
      {sent ? <SubmissionSuccess onReset={handleReset} /> : null}
      <form ref={formRef} noValidate onSubmit={handleSubmit} className="contact-form">
        <div className="contact-form-row">
          <FieldShell id="contact-name" label={FORM_LABELS.name} error={errors.name}>
            <input
              {...fieldProps("contact-name", errors.name)}
              type="text"
              autoComplete="name"
              value={draft.name}
              placeholder={FORM_LABELS.namePlaceholder}
              required
              onChange={(event) => handleFieldChange("name", event.target.value)}
            />
          </FieldShell>
          <FieldShell id="contact-email" label={FORM_LABELS.email} error={errors.email}>
            <input
              {...fieldProps("contact-email", errors.email)}
              type="email"
              dir="ltr"
              autoComplete="email"
              value={draft.email}
              placeholder={FORM_LABELS.emailPlaceholder}
              required
              onChange={(event) => handleFieldChange("email", event.target.value)}
            />
          </FieldShell>
        </div>
        <FieldShell id="contact-subject" label={FORM_LABELS.subject} error={errors.subject}>
          <Select
            dir="rtl"
            value={draft.subject}
            onValueChange={(value) => handleFieldChange("subject", value)}
          >
            <SelectTrigger
              id="contact-subject"
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? "contact-subject-error" : undefined}
              className="contact-input contact-select-trigger"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent dir="rtl" position="popper" className="contact-select-content">
              {SUBJECT_OPTIONS.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FieldShell>
        <FieldShell id="contact-message" label={FORM_LABELS.message} error={errors.message}>
          <textarea
            {...fieldProps("contact-message", errors.message)}
            value={draft.message}
            placeholder={FORM_LABELS.messagePlaceholder}
            rows={6}
            required
            onChange={(event) => handleFieldChange("message", event.target.value)}
          />
        </FieldShell>
        <div className="contact-submit-row">
          <button type="submit" className="btn btn-red contact-submit">
            <Send className="size-4" aria-hidden="true" />
            {FORM_LABELS.submit}
          </button>
          <p>{FORM_LABELS.formHint}</p>
        </div>
      </form>
    </section>
  );
}
