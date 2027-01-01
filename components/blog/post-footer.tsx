import Link from "next/link";
import { ArrowLeft, MessageCircle, PenLine, Send } from "lucide-react";

import { POST_LABELS } from "@/data/blog/post-config";
import { postHref } from "@/lib/routes";
import { SITE_URL } from "@/lib/site/site";

export function PostFooter({ slug, title }: { slug: string; title: string }) {
  const url = `${SITE_URL}${postHref(slug)}`;
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const shares = [
    {
      label: "تلگرام",
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
      Icon: Send,
    },
    {
      label: "واتساپ",
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      Icon: MessageCircle,
    },
    {
      label: "ایکس",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      Icon: undefined,
    },
  ];

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-6">
        <span className="text-sm font-extrabold">{POST_LABELS.shareLabel}</span>
        <div className="flex flex-wrap items-center gap-2">
          {shares.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${POST_LABELS.shareInPrefix} ${label}`}
              className="ref-tag gap-1.5"
            >
              {Icon ? (
                <Icon aria-hidden="true" className="size-4" />
              ) : (
                <span aria-hidden="true" className="font-black">
                  𝕏
                </span>
              )}
              {label}
            </a>
          ))}
        </div>
      </div>

      <div className="ref-note flex flex-wrap items-center gap-4">
        <span
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--red)]"
        >
          <PenLine className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-lg font-extrabold">{POST_LABELS.author}</div>
          <p>{POST_LABELS.authorNote}</p>
        </div>
        <Link href="/blog" className="ref-tag gap-1.5">
          {POST_LABELS.moreArticles}
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </div>
  );
}
