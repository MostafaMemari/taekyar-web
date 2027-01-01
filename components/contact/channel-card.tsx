import { Mail, Phone, Send } from "lucide-react";

import type { ContactChannel } from "@/data/contact";
import { InstagramIcon } from "@/components/shared/icons";

const CONTACT_ICONS = {
  mail: Mail,
  phone: Phone,
  send: Send,
  instagram: InstagramIcon,
} as const;

export function ChannelCard({ title, value, hint, href, isExternal, iconName }: ContactChannel) {
  const Icon = CONTACT_ICONS[iconName];
  return (
    <a
      href={href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={`${title}: ${value}`}
      className="ref-card ref-card-hover h-full focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--red)_10%,transparent)] text-[var(--red)]">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h2>{title}</h2>
      <span dir="ltr" className="break-all text-end font-bold">
        {value}
      </span>
      <p>{hint}</p>
    </a>
  );
}
