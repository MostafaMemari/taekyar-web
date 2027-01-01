"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";

import { BLOG_SEARCH } from "@/data/blog/index-page";
import { usePublicSearch } from "@/hooks/use-public-search";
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
  const [value, setValue] = useState(query);
  const [open, setOpen] = useState(false);
  const { results, isLoading } = usePublicSearch(value, "article");
  const clearHref = buildArchiveHref(action, { category });
  const inputId = variant === "hero" ? "blog-search-hero" : "blog-search-archive";
  const showSuggestions = open && value.trim().length >= 2;

  return (
    <div className={cn("ref-blog-search-wrap", variant === "hero" && "ref-blog-search-wrap-hero")}>
      <form
        method="get"
        action={action}
        role="search"
        className="ref-blog-search"
        onBlur={(event) => {
          if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
      >
        <label htmlFor={inputId} className="sr-only">
          {BLOG_SEARCH.label}
        </label>
        <Search aria-hidden="true" className="size-5 shrink-0 text-[var(--red)]" />
        <input
          id={inputId}
          type="search"
          name="q"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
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
      {showSuggestions ? (
        <div className="ref-blog-search-suggestions">
          {results.length > 0 ? (
            results.map((result) => (
              <Link key={result.id} href={result.href} onClick={() => setOpen(false)}>
                <span className="ref-blog-search-suggestion-title">{result.title}</span>
                <span className="ref-blog-search-suggestion-meta">{result.subtitle}</span>
                <span className="ref-blog-search-suggestion-badge">{result.badge}</span>
              </Link>
            ))
          ) : (
            <p>{isLoading ? "در حال جستجو" : "مقاله ای با این نام پیدا نشد؛ جستجو را کامل کن."}</p>
          )}
        </div>
      ) : null}
    </div>
  );
}
