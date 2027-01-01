import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface ImagePlaceholderProps {
  icon: LucideIcon;
  label?: string;
  className?: string;
  iconClassName?: string;
}

export function ImagePlaceholder({ icon: Icon, label, className, iconClassName }: ImagePlaceholderProps) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        "flex h-full w-full items-center justify-center overflow-hidden bg-muted ring-1 ring-inset ring-border",
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        strokeWidth={1.5}
        className={cn("size-8 text-muted-foreground/60 transition-transform duration-500", iconClassName)}
      />
    </div>
  );
}
