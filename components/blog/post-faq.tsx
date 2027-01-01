import { ChevronDown } from "lucide-react";

import { FaqJsonLd } from "@/components/faq/faq-section";
import { ReferenceSectionHead } from "@/components/reference/reference-ui";
import { POST_FAQ_COPY } from "@/data/blog/post-config";
import type { FaqRef } from "@/lib/blog";

export function PostFaq({ faqs }: { faqs: FaqRef[] }) {
  if (faqs.length === 0) return null;

  return (
    <section aria-label={POST_FAQ_COPY.title} className="mt-10">
      <FaqJsonLd faqs={faqs} />
      <ReferenceSectionHead eyebrow={POST_FAQ_COPY.eyebrow} title={POST_FAQ_COPY.title} />
      <div className="grid gap-3">
        {faqs.map((faq) => (
          <details key={faq.id} className="ref-card group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 font-extrabold [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1">{faq.question}</span>
              <ChevronDown
                aria-hidden="true"
                className="size-4 shrink-0 text-[var(--muted-text)] transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
