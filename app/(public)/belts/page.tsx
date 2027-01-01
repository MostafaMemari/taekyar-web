import type { Metadata } from "next";
import { buildStaticMetadata } from "@/lib/seo/seo";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd } from "@/lib/blog/structured-data";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { ReferenceCta, ReferenceHero } from "@/components/reference/reference-ui";
import { getBeltPages } from "@/lib/belts";
import { BELTS_PAGE } from "@/data/reference/pages";
import { FAMILY_IMAGES } from "@/lib/media/reference-images";
import { toFaDigits } from "@/lib/utils";


export const revalidate = 3600;
export async function generateMetadata(): Promise<Metadata> {
  return buildStaticMetadata({ title: "کمربندهای تکواندو", description: BELTS_PAGE.description, path: "/belts", keywords: "کمربند تکواندو, کمربندهای تکواندو, آزمون کمربند" });
}

const BELT_TAG_HREFS: Record<string, string> = {
  "تگوک ایل جانگ": "/techniques/poomsae/taegeuk-il-jang",
  "تگوک ایی جانگ": "/techniques/poomsae/taegeuk-ee-jang",
  "تگوک سام جانگ": "/techniques/poomsae/taegeuk-sam-jang",
  "تگوک سا جانگ": "/techniques/poomsae/taegeuk-sa-jang",
  "تگوک او جانگ": "/techniques/poomsae/taegeuk-oh-jang",
  "تگوک یوک جانگ": "/techniques/poomsae/taegeuk-yuk-jang",
  "تگوک چیل جانگ": "/techniques/poomsae/taegeuk-chil-jang",
  "تگوک پال جانگ": "/techniques/poomsae/taegeuk-pal-jang",
  "پومسه کوریو": "/techniques/poomsae/koryo",
};

export default async function BeltsPage() {
  const belts = await getBeltPages();
  return (
    <div className="wrap ref-page">
      <JsonLd data={breadcrumbJsonLd([{ name: "خانه", path: "/" }, { name: "کمربندها", path: "/belts" }])} />
      <ReferenceHero
        eyebrow={BELTS_PAGE.eyebrow}
        title={BELTS_PAGE.title}
        description={BELTS_PAGE.description}
        crumbs={[{ name: "خانه", path: "/" }, { name: "کمربندها" }]}
        stats={[
          { value: toFaDigits(belts.length), label: "مرحله کمربند" },
          { value: "۹", label: "فرم تا کوریو" },
          { value: "۳۰", label: "حرکت پومسه کوریو" },
        ]}
        image={FAMILY_IMAGES.poomsae}
      />
      <ol className="belt-page-grid">
        {belts.map((belt, index) => (
          <li key={belt.name}>
            <article className="ref-card belt-page-card">
              <span className="belt-page-strap" style={{ background: belt.color }} aria-hidden="true" />
              <div className="belt-page-head">
                <h2>کمربند {belt.name}</h2>
                <span className="ref-tag">مرحله {toFaDigits(index + 1)}</span>
              </div>
              <p>{belt.goal}</p>
              <div className="ref-chips">
                {belt.tags.map((tag) => <Link key={tag} className="ref-tag" href={BELT_TAG_HREFS[tag] ?? `/belts/${belt.slug}`}>{tag}</Link>)}
              </div>
              <Link className="belt-page-action" href={`/belts/${belt.slug}`}>
                فن های این کمربند
                <ChevronLeft aria-hidden="true" className="size-4" />
              </Link>
            </article>
          </li>
        ))}
      </ol>
      <section className="ref-note">
        <h2>یک نکته مهم درباره آزمون</h2>
        <p>{BELTS_PAGE.note}</p>
      </section>
      <ReferenceCta
        title="برای آزمون کمربند آماده می شوی؟"
        description="راهنمای آمادگی آزمون را بخوان و فن های مرحله خودت را از مرجع مرور کن."
        actionLabel="خواندن راهنمای آزمون"
        actionHref="/blog/belt-test-preparation-guide"
      />
    </div>
  );
}
