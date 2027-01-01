import type { Metadata } from "next";

import { ChannelCard } from "@/components/contact/channel-card";
import { CONTACT_CHANNELS } from "@/data/contact";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactHeader } from "@/components/contact/contact-header";
import { SupportInfo } from "@/components/contact/support-info";
import { getSiteSettings } from "@/lib/site/site-settings";

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "راه های ارتباط با تک یار؛ فرم پیام، ایمیل، تلفن و شبکه های اجتماعی برای سوال، پیشنهاد یا گزارش اشکال.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ subject?: string }> }) {
  const { subject } = await searchParams;
  const settings = await getSiteSettings();
  const channels = CONTACT_CHANNELS.map((channel) => {
    const social = settings.socials.find(
      (item) =>
        (channel.id === "telegram" && item.iconName === "telegram") ||
        (channel.id === "instagram" && item.iconName === "instagram"),
    );
    if (!social) return channel;
    const handle = social.href.replace(/\/+$/, "").split("/").pop();
    return { ...channel, href: social.href, value: handle ? `@${handle}` : channel.value };
  });
  return (
    <div className="wrap ref-page">
      <ContactHeader />
      <ul className="ref-grid-4">
        {channels.map((channel) => (
          <li key={channel.id} className="h-full">
            <ChannelCard {...channel} />
          </li>
        ))}
      </ul>
      <div className="ref-section grid items-start gap-4 lg:grid-cols-5">
        <div className="h-full lg:col-span-3">
          <ContactForm initialSubject={subject} />
        </div>
        <div className="h-full lg:col-span-2">
          <SupportInfo />
        </div>
      </div>
    </div>
  );
}
