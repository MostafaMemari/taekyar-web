"use client";

import Link from "next/link";
import { TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ErrorContentProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  homeHref?: string;
  homeLabel?: string;
}

export function ErrorContent({
  title = "مشکلی پیش آمد",
  description = "نتوانستیم این صفحه را بارگذاری کنیم؛ اتصال اینترنت را بررسی کن و دوباره تلاش کن.",
  onRetry,
  retryLabel = "تلاش مجدد",
  homeHref = "/",
  homeLabel = "صفحه اصلی",
}: ErrorContentProps) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center rounded-[22px] border border-border bg-card px-6 py-14 text-center sm:py-16">
      <span className="flex size-16 items-center justify-center rounded-[22px] bg-[color-mix(in_srgb,var(--red,#cd2e3a)_10%,transparent)] text-[var(--red,#cd2e3a)]">
        <TriangleAlert className="size-8" aria-hidden="true" />
      </span>
      <span aria-hidden="true" className="mt-6 flex h-2 w-24 overflow-hidden rounded-full">
        <span className="flex-1 bg-[var(--red,#cd2e3a)]" />
        <span className="flex-1 bg-[var(--blue,#0047a0)]" />
      </span>
      <h1 className="mt-6 text-balance text-2xl font-black leading-[1.5] sm:text-3xl [.space-ref_&]:text-[1.8rem]">{title}</h1>
      <p className="mt-3 max-w-sm text-pretty text-sm leading-7 text-muted-foreground">{description}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {onRetry ? (
          <Button type="button" onClick={onRetry} className="h-12 rounded-[14px] px-7 text-sm font-extrabold">
            {retryLabel}
          </Button>
        ) : null}
        <Button
          asChild
          variant="outline"
          className="h-12 rounded-[14px] bg-card px-7 text-sm font-extrabold"
        >
          <Link href={homeHref}>{homeLabel}</Link>
        </Button>
      </div>
    </div>
  );
}
