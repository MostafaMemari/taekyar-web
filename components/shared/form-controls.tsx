import { cn } from "@/lib/utils";

export const INPUT_CLASSES =
  "min-h-[52px] w-full rounded-[14px] border-[1.5px] border-border bg-muted/40 px-4 py-3 text-base leading-7 text-foreground outline-none transition placeholder:text-muted-foreground hover:border-foreground/30 focus-visible:border-ring focus-visible:bg-card focus-visible:ring-3 focus-visible:ring-ring/25 aria-invalid:border-destructive aria-invalid:bg-destructive/5 aria-invalid:ring-destructive/20";

export interface FieldLabelProps {
  htmlFor: string;
  children: React.ReactNode;
}

export function FieldLabel({ htmlFor, children }: FieldLabelProps) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-extrabold text-foreground">
      {children}
    </label>
  );
}

interface FieldErrorProps {
  errorId: string;
  message?: string;
}

export function FieldError({ errorId, message }: FieldErrorProps) {
  if (!message) return null;

  return (
    <p id={errorId} role="alert" className="mt-2 flex items-center gap-1.5 text-[13px] font-bold leading-6 text-destructive">
      <span aria-hidden="true" className="size-1 shrink-0 rounded-full bg-destructive" />
      {message}
    </p>
  );
}

export function getAriaProps(fieldId: string, errorMessage?: string, className?: string) {
  return {
    id: fieldId,
    "aria-invalid": Boolean(errorMessage),
    ...(errorMessage ? { "aria-describedby": `${fieldId}-error` } : {}),
    className: cn(INPUT_CLASSES, className),
  };
}