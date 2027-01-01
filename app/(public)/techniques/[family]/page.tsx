import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ReferenceChip,
  ReferenceCta,
  ReferenceHero,
  ReferenceSectionHead,

} from "@/components/reference/reference-ui";
import { JsonLd } from "@/components/shared/json-ld";
import { TechniqueExplorer } from "@/components/techniques/technique-explorer";
import { TECHNIQUE_FAMILY_PAGE } from "@/data/techniques";
import { getCategoryTree } from "@/lib/blog";
import { breadcrumbJsonLd, techniqueFamilyJsonLd } from "@/lib/blog/structured-data";
import { buildPageMetadata } from "@/lib/seo/seo";
import { resolveSeo } from "@/lib/seo/seo-resolve";
import { categoryHref } from "@/lib/routes";
import { getTechniqueFamilies, getTechniqueRecords } from "@/lib/techniques";
import { resolveCoverImage } from "@/lib/media/cover-image";
import { FAMILY_IMAGES, SPACE_IMAGE_2 } from "@/lib/media/reference-images";
import { toFaDigits } from "@/lib/utils";

export const revalidate = 3600;

interface TechniqueFamilyPageProps {
  params: Promise<{ family: string }>;
}

export async function generateStaticParams() {
  const families = await getTechniqueFamilies();
  return families.map((family) => ({ family: family.slug }));
}

export async function generateMetadata({ params }: TechniqueFamilyPageProps): Promise<Metadata> {
  const { family: slug } = await params;
  const families = await getTechniqueFamilies();
  const family = families.find((item) => item.slug === slug);

  if (!family) return { title: "خانواده فن یافت نشد", robots: { index: false, follow: false } };
  const seo = resolveSeo(family.seo, {
    title: `${TECHNIQUE_FAMILY_PAGE.listHead.titlePrefix} ${family.name}`,
    description: family.description || TECHNIQUE_FAMILY_PAGE.descriptionFallback,
    canonicalPath: `/techniques/${family.slug}`,
  });
  return buildPageMetadata({
    ...seo,
    keywords: seo.keywords ?? `${family.name}, فن های ${family.name}, آموزش تکواندو, ${family.group}`,
    path: `/techniques/${family.slug}`,
  });
}

export default async function TechniqueFamilyPage({ params }: TechniqueFamilyPageProps) {
  const { family: slug } = await params;
  const families = await getTechniqueFamilies();
  const familyIndex = families.findIndex((item) => item.slug === slug);
  const family = families[familyIndex];

  if (!family) notFound();

  const [categoryTree, allRecords] = await Promise.all([getCategoryTree(), getTechniqueRecords()]);
  const familyRecords = allRecords.filter((record) => record.family.slug === family.slug);
  const techniqueCategoryPath = categoryTree.find((node) => node.slug === "techniques" || node.path === "techniques")?.path ?? null;
  const magazineHref = techniqueCategoryPath ? categoryHref(techniqueCategoryPath) : "/blog";

  const entries = family.items.map((item) => ({
    item,
    familySlug: family.slug,
    familyName: family.name,
    familyGroup: family.group,
  }));
  const beltCount = new Set(family.items.map((item) => item.belt).filter(Boolean)).size;
  const levelCount = new Set(family.items.map((item) => item.level).filter(Boolean)).size;
  const stats = [
    { value: toFaDigits(family.items.length), label: TECHNIQUE_FAMILY_PAGE.stats[0].label },
    { value: toFaDigits(beltCount), label: TECHNIQUE_FAMILY_PAGE.stats[1].label },
    { value: toFaDigits(levelCount), label: TECHNIQUE_FAMILY_PAGE.stats[2].label },
  ];
  const storedImage = resolveCoverImage(family.image);
  const fallbackImage = FAMILY_IMAGES[family.slug] ?? {
    src: SPACE_IMAGE_2,
    alt: `خانواده فن ${family.name} در تکواندو`,
  };
  const heroImage = storedImage
    ? { src: storedImage, alt: family.imageAlt?.trim() || `خانواده فن ${family.name} در تکواندو` }
    : fallbackImage;
  const previousFamily =
    families.length > 1 ? families[(familyIndex - 1 + families.length) % families.length] : null;
  const nextFamily = families.length > 1 ? families[(familyIndex + 1) % families.length] : null;

  return (
    <>
      <JsonLd data={techniqueFamilyJsonLd(family, familyRecords)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "دانشنامه فن های تکواندو", path: "/techniques" },
          { name: family.name, path: `/techniques/${family.slug}` },
        ])}
      />
      <div className="wrap ref-page">
        <ReferenceHero
          eyebrow={family.group}
          title={
            <>
              {TECHNIQUE_FAMILY_PAGE.listHead.titlePrefix} {family.name}{" "}
              <span dir="ltr" className="align-middle text-[0.42em] font-bold opacity-35">
                {family.korean}
              </span>
            </>
          }
          description={family.description || TECHNIQUE_FAMILY_PAGE.descriptionFallback}
          korean={family.korean}
          crumbs={[
            { name: "خانه", path: "/" },
            { name: "دانشنامه فن ها", path: "/techniques" },
            { name: family.name },
          ]}
          stats={stats}
          image={heroImage}
          video={
            family.videoUrl
              ? {
                  src: family.videoUrl,
                  poster: heroImage?.src,
                  label: `پخش فیلم خانواده ${family.name}`,
                }
              : undefined
          }
        >
          <nav aria-label={TECHNIQUE_FAMILY_PAGE.chipsLabel} className="ref-chips mt-6">
          <ReferenceChip href="/techniques">{TECHNIQUE_FAMILY_PAGE.allChip}</ReferenceChip>
          {families.map((item) => (
            <ReferenceChip
              key={item.slug}
              href={`/techniques/${item.slug}`}
              active={item.slug === family.slug}
            >
              {item.name}
            </ReferenceChip>
            ))}
          </nav>
        </ReferenceHero>

        <section aria-label={`${TECHNIQUE_FAMILY_PAGE.listHead.titlePrefix} ${family.name}`}>
          <ReferenceSectionHead
            eyebrow={TECHNIQUE_FAMILY_PAGE.listHead.eyebrow}
            title={`${TECHNIQUE_FAMILY_PAGE.listHead.titlePrefix} ${family.name}`}
            description={TECHNIQUE_FAMILY_PAGE.listHead.description}
          />
          <TechniqueExplorer
            entries={entries}
            searchPlaceholder={TECHNIQUE_FAMILY_PAGE.searchPlaceholder}
            showFilters
            scope={family.slug}
          />
        </section>

        {previousFamily && nextFamily ? (
          <nav aria-label={TECHNIQUE_FAMILY_PAGE.chipsLabel} className="ref-pager">
            <Link href={`/techniques/${previousFamily.slug}`}>
              <span>{TECHNIQUE_FAMILY_PAGE.previousFamilyLabel}</span>
              {previousFamily.name}{" "}
              <span dir="ltr" className="inline opacity-60">
                {previousFamily.korean}
              </span>
            </Link>
            <Link href={`/techniques/${nextFamily.slug}`}>
              <span>{TECHNIQUE_FAMILY_PAGE.nextFamilyLabel}</span>
              {nextFamily.name}{" "}
              <span dir="ltr" className="inline opacity-60">
                {nextFamily.korean}
              </span>
            </Link>
          </nav>
        ) : null}

        <ReferenceCta
          title={TECHNIQUE_FAMILY_PAGE.magazineCta.title}
          description={TECHNIQUE_FAMILY_PAGE.magazineCta.description}
          actionLabel={TECHNIQUE_FAMILY_PAGE.magazineCta.label}
          actionHref={magazineHref}
        />
      </div>
    </>
  );
}
