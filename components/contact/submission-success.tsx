"use client";

import { CircleCheck, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FORM_LABELS } from "@/data/contact";

export function SubmissionSuccess({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex min-h-80 flex-col items-center justify-center text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--blue)_10%,transparent)] text-[var(--blue)]">
        <CircleCheck className="size-7" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-lg font-black">{FORM_LABELS.successTitle}</h3>
      <p className="mt-2 max-w-sm text-sm leading-7 text-[var(--muted-text)]">{FORM_LABELS.successDescription}</p>
      <Button
        type="button"
        variant="outline"
        onClick={onReset}
        className="mt-6 h-11 gap-2 rounded-[14px] px-6 text-sm font-bold"
      >
        <RotateCcw className="size-4" aria-hidden="true" />
        {FORM_LABELS.resetAction}
      </Button>
    </div>
  );
}
