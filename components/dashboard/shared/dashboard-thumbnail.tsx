"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

import { cn } from "@/lib/utils";

interface DashboardThumbnailProps {
  src: string | null | undefined;
  fallbackText?: string;
  className?: string;
}

export function DashboardThumbnail({ src, fallbackText, className }: DashboardThumbnailProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-[11px] font-bold text-muted-foreground ring-1 ring-border",
          className,
        )}
        aria-hidden="true"
        title="تصویر در دسترس نیست"
      >
        {fallbackText?.trim().charAt(0) || <ImageOff className="size-4" />}
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={40}
      height={40}
      unoptimized
      onError={() => setFailed(true)}
      className={cn("size-10 shrink-0 rounded-lg object-cover ring-1 ring-border", className)}
    />
  );
}
