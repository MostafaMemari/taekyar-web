import type { Metadata } from "next";
import { buildStaticMetadata } from "@/lib/seo/seo";

import {
  ReferenceChip,
  ReferenceCta,
  ReferenceHero,
  ReferenceSectionHead,

} from "@/components/reference/reference-ui";
import { JsonLd } from "@/components/shared/json-ld";
import { TechniqueExplorer } from "@/components/techniques/technique-explorer";
import { TechniqueFamilyCard } from "@/components/techniques/technique-family-card";
import { TECHNIQUES_PAGE } from "@/data/techniques";
import { breadcrumbJsonLd } from "@/lib/blog/structured-data";
import { getTechniqueFamilies } from "@/lib/techniques";
import { SPACE_IMAGE_4 } from "@/lib/media/reference-images";
import { toFaDigits } from "@/lib/utils";

export const revalidate = 3600;

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ q?: string; belt?: string }> }): Promise<Metadata> {
  const { q = "", belt = "" } = await searchParams;
  return buildStaticMetadata({
    title: TECHNIQUES_PAGE.title,
    description: TECHNIQUES_PAGE.description,
    path: "/techniques",
    keywords: "فن های تکواندو, آموزش فن تکواندو, فرم تکواندو, پومسه کوریو, چاگی, ماکی, جیروگی, سوگی",
    ...(q || belt ? { robots: { index: false, follow: true } } : {}),
  });
}

export default async function TechniquesPage({ searchParams }: { searchParams: Promise<{ q?: string; belt?: string }> }) {
  const { q = "", belt = "" } = await searchParams;
  const families = await getTechniqueFamilies();
  const entries = families.flatMap((family) =>
    family.items.map((item) => ({
      item,
      familySlug: family.slug,
      familyName: family.name,
      familyGroup: family.group,
    })),
  );
  const levelCount = new Set(entries.map((entry) => entry.item.level).filter(Boolean)).size;
  const stats = [
    { value: toFaDigits(families.length), label: TECHNIQUES_PAGE.stats[0].label },
    { value: toFaDigits(entries.length), label: TECHNIQUES_PAGE.stats[1].label },
    { value: toFaDigits(levelCount), label: TECHNIQUES_PAGE.stats[2].label },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: TECHNIQUES_PAGE.title, path: "/techniques" },
        ])}
      />
      <div className="wrap ref-page">
        <ReferenceHero
          eyebrow={TECHNIQUES_PAGE.eyebrow}
          title={TECHNIQUES_PAGE.title}
          description={TECHNIQUES_PAGE.description}
          crumbs={[{ name: "خانه", path: "/" }, { name: TECHNIQUES_PAGE.title }]}
          stats={stats}
          image={{ src: SPACE_IMAGE_4, alt: "دو تکواندوکار در مسابقه کیوروگی" }}
        >
          <nav aria-label={TECHNIQUES_PAGE.familiesHead.title} className="ref-chips mt-7">
            {families.map((family) => (
              <ReferenceChip key={family.slug} href={`/techniques/${family.slug}`}>
                {family.name}
              </ReferenceChip>
            ))}
          </nav>
        </ReferenceHero>

        <section aria-label={TECHNIQUES_PAGE.familiesHead.title}>
          <ReferenceSectionHead
            eyebrow={TECHNIQUES_PAGE.familiesHead.eyebrow}
            title={TECHNIQUES_PAGE.familiesHead.title}
            description={TECHNIQUES_PAGE.familiesHead.description}
          />
          <ul className="ref-grid-2 m-0 list-none p-0">
            {families.map((family) => (
              <li key={family.slug} className="min-w-0">
                <TechniqueFamilyCard family={family} />
              </li>
            ))}
          </ul>
        </section>

        <section id="technique-search" aria-label={TECHNIQUES_PAGE.searchHead.title} className="ref-section scroll-mt-24">
          <ReferenceSectionHead
            eyebrow={TECHNIQUES_PAGE.searchHead.eyebrow}
            title={TECHNIQUES_PAGE.searchHead.title}
            description={TECHNIQUES_PAGE.searchHead.description}
          />
          <TechniqueExplorer
            entries={entries}
            searchPlaceholder={TECHNIQUES_PAGE.searchPlaceholder}
            showFilters
            requireQuery={!q && !belt}
            initialQuery={q}
            initialBelt={belt || null}
          />
        </section>

        <section className="ref-note">
          <h2>{TECHNIQUES_PAGE.note.title}</h2>
          <p>{TECHNIQUES_PAGE.note.description}</p>
        </section>

        <ReferenceCta
          title={TECHNIQUES_PAGE.cta.title}
          description={TECHNIQUES_PAGE.cta.description}
          actionLabel={TECHNIQUES_PAGE.cta.label}
          actionHref={TECHNIQUES_PAGE.cta.href}
        />
      </div>
    </>
  );
}
