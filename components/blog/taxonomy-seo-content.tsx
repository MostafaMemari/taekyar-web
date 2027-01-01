import Image from "next/image";
import type { LucideIcon } from "lucide-react";

import { parsePostHtml, sanitizePostHtml } from "@/lib/blog/post-content";
import { r2PublicUrl } from "@/lib/media/r2-url";

interface TaxonomySeoContentProps {
  title: string;
  content: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  placeholderIcon?: LucideIcon;
}

export function TaxonomySeoContent({
  title,
  content,
  imageUrl,
  imageAlt,
  placeholderIcon: PlaceholderIcon,
}: TaxonomySeoContentProps) {
  return (
    <section aria-labelledby="taxonomy-seo-heading" className="ref-note mt-10">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {imageUrl ? (
          <Image
            src={r2PublicUrl(imageUrl)}
            alt={imageAlt || title}
            width={320}
            height={320}
            unoptimized
            className="aspect-square w-full max-w-40 shrink-0 rounded-2xl bg-[var(--surface)] object-contain p-2"
          />
        ) : PlaceholderIcon ? (
          <span
            aria-hidden="true"
            className="flex aspect-square w-full max-w-40 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--muted-text)]"
          >
            <PlaceholderIcon className="size-11" />
          </span>
        ) : null}

        <div className="min-w-0">
          <h2 id="taxonomy-seo-heading">{title}</h2>
          <div
            className="ref-prose mt-2"
            dangerouslySetInnerHTML={{ __html: sanitizePostHtml(parsePostHtml(content)) }}
          />
        </div>
      </div>
    </section>
  );
}
