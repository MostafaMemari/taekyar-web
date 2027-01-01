import type { Metadata } from "next";
import { buildStaticMetadata } from "@/lib/seo/seo";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd } from "@/lib/blog/structured-data";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { ReferenceCta, ReferenceHero } from "@/components/reference/reference-ui";
import { BELT_PAGES } from "@/data/reference/belts";
import { BELTS_PAGE } from "@/data/reference/pages";
import { FAMILY_IMAGES } from "@/lib/media/reference-images";
import { toFaDigits } from "@/lib/utils";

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

const BELT_POOMSAE_HREFS: Record<string, string> = {
  white: "/techniques/poomsae/taegeuk-il-jang",
  yellow: "/techniques/poomsae/taegeuk-ee-jang",
  green: "/techniques/poomsae/taegeuk-sam-jang",
  blue: "/techniques/poomsae/taegeuk-oh-jang",
  red: "/techniques/poomsae/taegeuk-chil-jang",
  black: "/techniques/poomsae/koryo",
};

export default function BeltsPage() {
  return (
    <div className="wrap ref-page">
      <JsonLd data={breadcrumbJsonLd([{ name: "خانه", path: "/" }, { name: "کمربندها", path: "/belts" }])} />
      <ReferenceHero
        eyebrow={BELTS_PAGE.eyebrow}
        title={BELTS_PAGE.title}
        description={BELTS_PAGE.description}
        korean="띠"
        crumbs={[{ name: "خانه", path: "/" }, { name: "کمربندها" }]}
        stats={[
          { value: toFaDigits(BELT_PAGES.length), label: "مرحله کمربند" },
          { value: "۹", label: "فرم تا کوریو" },
          { value: "۳۰", label: "حرکت پومسه کوریو" },
        ]}
        image={FAMILY_IMAGES.poomsae}
      />
      <ol className="belt-page-grid">
        {BELT_PAGES.map((belt, index) => (
          <li key={belt.name}>
            <article className="ref-card belt-page-card">
              <span className="belt-page-strap" style={{ background: belt.color }} aria-hidden="true" />
              <div className="belt-page-head">
                <h2>کمربند {belt.name}</h2>
                <span className="ref-tag">مرحله {toFaDigits(index + 1)}</span>
              </div>
              <p className="belt-page-poomsae"><Link href={BELT_POOMSAE_HREFS[belt.slug] ?? `/belts/${belt.slug}`}>{belt.poomsae}</Link></p>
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
