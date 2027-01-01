import Link from "next/link";
import { Search, X } from "lucide-react";

import { BLOG_SEARCH } from "@/data/blog/index-page";
import { buildArchiveHref } from "@/lib/blog/archive";
import { cn } from "@/lib/utils";

interface BlogSearchProps {
  action: string;
  query: string;
  category?: string | null;
  placeholder?: string;
  variant?: "hero" | "toolbar";
}

export function BlogSearch({
  action,
  query,
  category,
  placeholder = BLOG_SEARCH.placeholder,
  variant = "toolbar",
}: BlogSearchProps) {
  const clearHref = buildArchiveHref(action, { category });
  const inputId = variant === "hero" ? "blog-search-hero" : "blog-search-archive";

  return (
    <form
      method="get"
      action={action}
      role="search"
      className={cn("ref-blog-search", variant === "hero" && "ref-blog-search-hero")}
    >
      <label htmlFor={inputId} className="sr-only">
        {BLOG_SEARCH.label}
      </label>
      <Search aria-hidden="true" className="size-5 shrink-0 text-[var(--red)]" />
      <input
        id={inputId}
        type="search"
        name="q"
        defaultValue={query}
        placeholder={placeholder}
        autoComplete="off"
        enterKeyHint="search"
      />
      {category ? <input type="hidden" name="category" value={category} /> : null}
      {query ? (
        <Link href={clearHref} aria-label={BLOG_SEARCH.clear} className="ref-blog-search-clear">
          <X aria-hidden="true" className="size-4" />
          <span className="hidden sm:inline">{BLOG_SEARCH.clear}</span>
        </Link>
      ) : null}
      <button type="submit" className="btn btn-red ref-blog-search-submit">
        {BLOG_SEARCH.submit}
      </button>
    </form>
  );
}
