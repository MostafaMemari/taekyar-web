"use client";

import { useState } from "react";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FORM_LABELS, SUBJECT_OPTIONS, type ContactMessageDraft } from "@/data/contact";
import { FieldError, FieldLabel, getAriaProps } from "@/components/shared/form-controls";
import { SubmissionSuccess } from "./submission-success";
import {
  EMPTY_CONTACT_DRAFT,
  buildMailtoLink,
  validateContactDraft,
  type ContactDraftErrors,
} from "@/lib/contact-submission";

interface FieldProps {
  draft: ContactMessageDraft;
  errors: ContactDraftErrors;
  onFieldChange: <Key extends keyof ContactMessageDraft>(
    key: Key,
    value: ContactMessageDraft[Key]
  ) => void;
}

function NameField({ draft, errors, onFieldChange }: FieldProps) {
  return (
    <div>
      <FieldLabel htmlFor="contact-name">{FORM_LABELS.name}</FieldLabel>
      <input
        {...getAriaProps("contact-name", errors.name)}
        type="text"
        autoComplete="name"
        value={draft.name}
        placeholder={FORM_LABELS.namePlaceholder}
        required
        onChange={(event) => onFieldChange("name", event.target.value)}
      />
      <FieldError errorId="contact-name-error" message={errors.name} />
    </div>
  );
}

function EmailField({ draft, errors, onFieldChange }: FieldProps) {
  return (
    <div>
      <FieldLabel htmlFor="contact-email">{FORM_LABELS.email}</FieldLabel>
      <input
        {...getAriaProps("contact-email", errors.email)}
        type="email"
        dir="ltr"
        autoComplete="email"
        value={draft.email}
        placeholder={FORM_LABELS.emailPlaceholder}
        required
        onChange={(event) => onFieldChange("email", event.target.value)}
      />
      <FieldError errorId="contact-email-error" message={errors.email} />
    </div>
  );
}

function SubjectField({ draft, onFieldChange }: Omit<FieldProps, "errors">) {
  return (
    <div>
      <FieldLabel htmlFor="contact-subject">{FORM_LABELS.subject}</FieldLabel>
      <select
        {...getAriaProps("contact-subject")}
        value={draft.subject}
        onChange={(event) => onFieldChange("subject", event.target.value)}
      >
        {SUBJECT_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function MessageField({ draft, errors, onFieldChange }: FieldProps) {
  return (
    <div>
      <FieldLabel htmlFor="contact-message">{FORM_LABELS.message}</FieldLabel>
      <textarea
        {...getAriaProps("contact-message", errors.message, "min-h-36 resize-y")}
        value={draft.message}
        placeholder={FORM_LABELS.messagePlaceholder}
        rows={6}
        required
        onChange={(event) => onFieldChange("message", event.target.value)}
      />
      <FieldError errorId="contact-message-error" message={errors.message} />
    </div>
  );
}

export function ContactForm({ initialSubject }: { initialSubject?: string }) {
  const [draft, setDraft] = useState<ContactMessageDraft>(() => ({ ...EMPTY_CONTACT_DRAFT, subject: SUBJECT_OPTIONS.includes(initialSubject as typeof SUBJECT_OPTIONS[number]) ? initialSubject as typeof SUBJECT_OPTIONS[number] : EMPTY_CONTACT_DRAFT.subject }));
  const [errors, setErrors] = useState<ContactDraftErrors>({});
  const [sent, setSent] = useState(false);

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
    if (Object.keys(nextErrors).length > 0) return;

    window.location.href = buildMailtoLink(draft);
    setSent(true);
  }

  function handleReset() {
    setDraft((previous) => ({ ...EMPTY_CONTACT_DRAFT, subject: previous.subject }));
    setErrors({});
    setSent(false);
  }

  return (
    <div className="ref-card h-full">
      {sent ? <SubmissionSuccess onReset={handleReset} /> : null}
        <>
          <h2>{FORM_LABELS.legend}</h2>
          <form noValidate onSubmit={handleSubmit} className="mt-4 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <NameField draft={draft} errors={errors} onFieldChange={handleFieldChange} />
              <EmailField draft={draft} errors={errors} onFieldChange={handleFieldChange} />
            </div>
            <SubjectField draft={draft} onFieldChange={handleFieldChange} />
            <MessageField draft={draft} errors={errors} onFieldChange={handleFieldChange} />
            <div>
              <Button
                type="submit"
                size="lg"
                className="h-12 w-full gap-2 rounded-[14px] text-[15px] font-extrabold sm:w-auto sm:px-10"
              >
                <Send className="size-4" aria-hidden="true" />
                {FORM_LABELS.submit}
              </Button>
              <p className="mt-3 text-xs leading-6 text-[var(--muted-text)]">{FORM_LABELS.formHint}</p>
            </div>
          </form>
        </>
    </div>
  );
}
