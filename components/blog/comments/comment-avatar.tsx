import { cn } from "@/lib/utils";

export function CommentAvatar({ author, small }: { author: string; small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 select-none items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface2)] font-black text-[var(--red)]",
        small ? "size-9 text-sm" : "size-10 text-base",
      )}
    >
      {author.trim().charAt(0)}
    </span>
  );
}

export function CommentRole({ role, team }: { role: string; team?: boolean }) {
  return (
    <span
      className={cn(
        "rounded-full bg-[var(--surface2)] px-2 py-0.5 text-[11px] font-bold leading-5",
        team ? "text-[var(--red)]" : "text-[var(--muted-text)]",
      )}
    >
      {role}
    </span>
  );
}
