import { ArrowUpLeft, Mail, Phone, Send } from "lucide-react";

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
      className="contact-channel"
    >
      <span className="contact-channel-icon" aria-hidden="true">
        <Icon className="size-5" />
      </span>
      <span className="contact-channel-text">
        <span className="contact-channel-title">{title}</span>
        <span dir="ltr" className="contact-channel-value">{value}</span>
        <span className="contact-channel-hint">{hint}</span>
      </span>
      <ArrowUpLeft className="contact-channel-arrow size-4" aria-hidden="true" />
    </a>
  );
}
