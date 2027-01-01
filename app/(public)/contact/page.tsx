import type { Metadata } from "next";
import { buildStaticMetadata } from "@/lib/seo/seo";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd } from "@/lib/blog/structured-data";

import { ChannelCard } from "@/components/contact/channel-card";
import { CONTACT_CHANNELS } from "@/data/contact";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactHeader } from "@/components/contact/contact-header";
import { SupportInfo } from "@/components/contact/support-info";
import { getSiteSettings } from "@/lib/site/site-settings";


export const revalidate = 3600;
export async function generateMetadata(): Promise<Metadata> {
  return buildStaticMetadata({ title: "تماس با ما", description: "راه های ارتباط با تک یار؛ فرم پیام، ایمیل، تلفن و شبکه های اجتماعی برای سوال، پیشنهاد یا گزارش اشکال.", path: "/contact", keywords: "تماس با تک یار" });
}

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
      <JsonLd data={breadcrumbJsonLd([{ name: "خانه", path: "/" }, { name: "تماس با ما", path: "/contact" }])} />
      <ContactHeader
        aside={
          <div className="ref-hero-aside contact-channels">
            <span className="eyebrow">راه های ارتباطی</span>
            <ul className="contact-channel-list">
              {channels.map((channel) => (
                <li key={channel.id}>
                  <ChannelCard {...channel} />
                </li>
              ))}
            </ul>
          </div>
        }
      />
      <div className="contact-layout">
        <div className="min-w-0">
          <ContactForm initialSubject={subject} />
        </div>
        <div className="min-w-0">
          <SupportInfo />
        </div>
      </div>
    </div>
  );
}
