import type { Metadata } from "next";
import { buildStaticMetadata } from "@/lib/seo/seo";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd } from "@/lib/blog/structured-data";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import { ReferenceCta, ReferenceHero } from "@/components/reference/reference-ui";
import { SPACE_BELTS } from "@/data/reference/space";
import { BELTS_PAGE } from "@/data/reference/pages";
import { FAMILY_IMAGES } from "@/lib/media/reference-images";
import { toFaDigits } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  return buildStaticMetadata({ title: "کمربندهای تکواندو", description: BELTS_PAGE.description, path: "/belts", keywords: "کمربند تکواندو, کمربندهای تکواندو, آزمون کمربند" });
}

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
          { value: toFaDigits(SPACE_BELTS.length), label: "مرحله کمربند" },
          { value: "۱۷", label: "پومسه تگوک و دان" },
          { value: "۵۵", label: "فن و فرم در مرجع" },
        ]}
        image={FAMILY_IMAGES.poomsae}
      />
      <ol className="belt-page-grid">
        {SPACE_BELTS.map((belt, index) => (
          <li key={belt.name}>
            <article className="ref-card belt-page-card">
              <span className="belt-page-strap" style={{ background: belt.color }} aria-hidden="true" />
              <div className="belt-page-head">
                <h2>کمربند {belt.name}</h2>
                <span className="ref-tag">مرحله {toFaDigits(index + 1)}</span>
              </div>
              <p className="belt-page-poomsae">{belt.poomsae}</p>
              <p>{belt.desc}</p>
              <div className="ref-chips">
                {belt.tags.map((tag) => <span key={tag} className="ref-tag">{tag}</span>)}
              </div>
              <Link className="belt-page-action" href={`/techniques?belt=${encodeURIComponent(belt.name)}#technique-search`}>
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
