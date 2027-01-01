"use client";

import { CircleCheck, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FORM_LABELS } from "@/data/contact";

export function SubmissionSuccess({ onReset }: { onReset: () => void }) {
  return (
    <div role="status" className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--blue)_8%,transparent)] p-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--blue)_10%,transparent)] text-[var(--blue)]">
        <CircleCheck className="size-7" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1"><h3 className="text-base font-black">{FORM_LABELS.successTitle}</h3>
      <p className="mt-1 text-sm leading-7 text-[var(--muted-text)]">{FORM_LABELS.successDescription}</p></div>
      <Button
        type="button"
        variant="outline"
        onClick={onReset}
        className="h-11 gap-2 rounded-[14px] px-5 text-sm font-bold"
      >
        <RotateCcw className="size-4" aria-hidden="true" />
        {FORM_LABELS.resetAction}
      </Button>
    </div>
  );
}
