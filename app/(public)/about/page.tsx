import type { Metadata } from "next";
import { buildStaticMetadata } from "@/lib/seo/seo";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd } from "@/lib/blog/structured-data";

import { AboutHeader } from "@/components/about/about-header";
import { AboutStats } from "@/components/about/about-stats";
import { AboutStory } from "@/components/about/about-story";
import { AboutValues } from "@/components/about/about-values";
import { ContactBanner } from "@/components/shared/contact-banner";
import { ABOUT_CTA } from "@/data/about";
import { getTechniqueRecords } from "@/lib/techniques";


export const revalidate = 3600;
export async function generateMetadata(): Promise<Metadata> {
  return buildStaticMetadata({ title: "درباره ما", description: "آشنایی با تک یار؛ مرجع فارسی فن ها، فرم ها، پومسه و کمربندهای تکواندو برای هنرجو و مربی، همراه مجله تمرینی تک یار.", path: "/about", keywords: "درباره تک یار, مرجع تکواندو" });
}

export default async function AboutPage() {
  const records = await getTechniqueRecords();
  const values = {
    techniques: records.length,
    families: new Set(records.map((record) => record.family.slug)).size,
    poomsae: records.filter((record) => record.family.slug === "poomsae").length,
    belts: new Set(records.flatMap((record) => ["سفید", "زرد", "سبز", "آبی", "قرمز", "مشکی"].filter((color) => record.item.belt.includes(color)))).size,
  };

  return (
    <div className="wrap ref-page">
      <JsonLd data={breadcrumbJsonLd([{ name: "خانه", path: "/" }, { name: "درباره ما", path: "/about" }])} />
      <AboutHeader />
      <AboutStats values={values} />
      <div className="ref-section">
        <AboutStory />
      </div>
      <div className="ref-section">
        <AboutValues />
      </div>
      <ContactBanner
        title={ABOUT_CTA.title}
        description={ABOUT_CTA.description}
        actionLabel={ABOUT_CTA.actionLabel}
        actionHref={ABOUT_CTA.actionHref}
      />
    </div>
  );
}
