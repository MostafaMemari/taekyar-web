import type { ReactNode } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn, toFaDigits } from "@/lib/utils";

interface DashboardToolbarProps {
  children: ReactNode;
  className?: string;
}

export function DashboardToolbar({ children, className }: DashboardToolbarProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2.5 border-b border-border px-3 py-3 sm:px-4", className)}>
      {children}
    </div>
  );
}

interface DashboardSearchFieldProps {
  action: string;
  label: string;
  placeholder: string;
  defaultValue?: string;
  name?: string;
  className?: string;
  hiddenFields?: Record<string, string | undefined>;
}

export function DashboardSearchField({
  action,
  label,
  placeholder,
  defaultValue,
  name = "q",
  className,
  hiddenFields,
}: DashboardSearchFieldProps) {
  return (
    <form
      role="search"
      aria-label={label}
      action={action}
      className={cn("relative min-w-[12rem] flex-1", className)}
    >
      {Object.entries(hiddenFields ?? {}).map(([key, value]) =>
        value ? <input key={key} type="hidden" name={key} value={value} /> : null,
      )}
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        type="search"
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-label={label}
        className="h-10 rounded-lg border-border bg-background ps-9 pe-10 text-sm"
      />
      {defaultValue ? (
        <Link
          href={action}
          aria-label="پاک کردن جستجو"
          title="پاک کردن جستجو"
          className="absolute end-1.5 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          <X className="size-4" aria-hidden="true" />
        </Link>
      ) : null}
    </form>
  );
}

interface DashboardCountChipProps {
  count: number;
  suffix?: string;
  className?: string;
}

export function DashboardCountChip({ count, suffix, className }: DashboardCountChipProps) {
  return (
    <span
      role="status"
      className={cn(
        "inline-flex shrink-0 items-center rounded-md border border-border bg-muted px-2.5 py-1 text-[11px] font-semibold tabular-nums text-muted-foreground",
        className,
      )}
    >
      {toFaDigits(count)}
      {suffix ? <span className="ms-1">{suffix}</span> : null}
    </span>
  );
}
