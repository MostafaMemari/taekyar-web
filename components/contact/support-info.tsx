import Link from "next/link";
import { ArrowLeft, BookOpen, MessageCircleQuestion, PenLine, Send } from "lucide-react";

import { FOLLOW_TITLE, PRE_CONTACT_TIPS, QUICK_FAQ_LABEL, type TipIconName } from "@/data/contact";
import { getSiteSettings } from "@/lib/site/site-settings";
import { InstagramIcon, XIcon, YoutubeIcon } from "@/components/shared/icons";

const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  telegram: Send,
  youtube: YoutubeIcon,
  x: XIcon,
} as const;

const TIP_ICONS: Record<TipIconName, typeof PenLine> = {
  "pen-line": PenLine,
  "book-open": BookOpen,
};

export async function SupportInfo() {
  const settings = await getSiteSettings();

  return (
    <aside aria-label="راهنمای تماس" className="ref-card h-full">
      <h2>پیش از ارسال پیام</h2>
      <ul className="mt-2 space-y-4">
        {PRE_CONTACT_TIPS.map(({ title, description, iconName }) => {
          const Icon = TIP_ICONS[iconName];
          return (
            <li key={title} className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--blue)_10%,transparent)] text-[var(--blue)]">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block font-bold">{title}</span>
                <p>{description}</p>
              </div>
            </li>
          );
        })}
        <li className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--blue)_10%,transparent)] text-[var(--blue)]">
            <MessageCircleQuestion className="size-4" aria-hidden="true" />
          </span>
          <p className="min-w-0">{QUICK_FAQ_LABEL}</p>
        </li>
      </ul>

      <Link href="/faq" className="btn btn-ghost mt-4 w-full">
        مشاهده پرسش های متداول
        <ArrowLeft className="size-4" aria-hidden="true" />
      </Link>

      {settings.socials.filter((social) => social.iconName !== "telegram" && social.iconName !== "instagram").length > 0 ? (
        <div className="mt-4 border-t border-[var(--line)] pt-5">
          <span className="block font-bold">{FOLLOW_TITLE}</span>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            {settings.socials.filter((social) => social.iconName !== "telegram" && social.iconName !== "instagram").map(({ label, href, iconName }) => {
              const Icon = SOCIAL_ICONS[iconName];
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-[14px] border border-[var(--line)] text-[var(--muted-text)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <Icon className="size-[18px]" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      ) : null}
    </aside>
  );
}
