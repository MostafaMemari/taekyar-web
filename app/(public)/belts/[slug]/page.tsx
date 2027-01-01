import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Cake, CalendarClock, ChevronLeft, ChevronRight, ScrollText } from "lucide-react";

import { ReferenceHero, ReferenceSectionHead } from "@/components/reference/reference-ui";
import { JsonLd } from "@/components/shared/json-ld";
import { TechniqueCard } from "@/components/techniques/technique-card";
import { BELT_DETAIL_TEXT } from "@/data/reference/belts";
import { getBeltPage, getBeltPages } from "@/lib/belts";
import { BELTS_PAGE } from "@/data/reference/pages";
import { beltJsonLd, breadcrumbJsonLd } from "@/lib/blog/structured-data";
import { FAMILY_IMAGES } from "@/lib/media/reference-images";
import { buildPageMetadata, parseRobotsTags } from "@/lib/seo/seo";
import { getTechniqueRecords } from "@/lib/techniques";
import { toFaDigits } from "@/lib/utils";


export const revalidate = 3600;
interface BeltPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const belts = await getBeltPages();
  return belts.map((belt) => ({ slug: belt.slug }));
}

export async function generateMetadata({ params }: BeltPageProps): Promise<Metadata> {
  const { slug } = await params;
  const belt = await getBeltPage(slug);
  if (!belt) return { title: "کمربند یافت نشد", robots: { index: false, follow: false } };
  return buildPageMetadata({
    title: belt.seoTitle,
    description: belt.seoDescription,
    path: `/belts/${belt.slug}`,
    keywords: belt.keywords,
    canonical: belt.canonical ?? `/belts/${belt.slug}`,
    robots: parseRobotsTags(belt.robotsTags),
  });
}

export default async function BeltDetailPage({ params }: BeltPageProps) {
  const { slug } = await params;
  const [belt, belts] = await Promise.all([getBeltPage(slug), getBeltPages()]);
  if (!belt) notFound();
  const beltIndex = belts.findIndex((entry) => entry.slug === belt.slug);
  const previousBelt = belts[beltIndex - 1];
  const nextBelt = belts[beltIndex + 1];
  const records = await getTechniqueRecords();
  const recordByHref = new Map(records.map((record) => [record.href, record]));
  const toEntry = (record: (typeof records)[number]) => ({
    item: record.item,
    familySlug: record.family.slug,
    familyName: record.family.name,
    familyGroup: record.family.group,
    isNew: belt.beltValues.includes(record.item.belt),
  });
  const poomsaeEntries = records
    .filter((record) => record.family.slug === "poomsae" && belt.beltValues.includes(record.item.belt))
    .map(toEntry);
  const formTechniqueHrefs = [
    ...new Set(
      records
        .filter((record) => record.family.slug === "poomsae" && belt.beltValues.includes(record.item.belt))
        .flatMap((record) => (record.detail.movements ?? []).flatMap((movement) => movement.links ?? []))
        .map((link) => link.href),
    ),
  ];
  const techniqueEntries = formTechniqueHrefs
    .map((href) => recordByHref.get(href))
    .filter((record) => record !== undefined)
    .map(toEntry);
  const entries = [...poomsaeEntries, ...techniqueEntries];
  const hasTaegeukForm = poomsaeEntries.some((entry) => entry.item.slug.startsWith("taegeuk-"));
  const hasDanPoomsae = poomsaeEntries.some((entry) => !entry.item.slug.startsWith("taegeuk-"));
  const formSectionTitle = hasTaegeukForm && hasDanPoomsae ? BELT_DETAIL_TEXT.formAndPoomsaeTitle : hasDanPoomsae ? BELT_DETAIL_TEXT.poomsaeTitle : BELT_DETAIL_TEXT.formTitle;
  const formUnit = hasTaegeukForm && hasDanPoomsae ? BELT_DETAIL_TEXT.formAndPoomsaeUnit : hasDanPoomsae ? BELT_DETAIL_TEXT.poomsaeUnit : BELT_DETAIL_TEXT.formUnit;
  const isChigi = (entry: (typeof techniqueEntries)[number]) =>
    entry.familySlug === "jirugi" && (entry.item.slug.includes("chigi") || entry.item.name.includes("چیگی"));
  const techniqueGroups = [
    { group: "چاگی (ضربات پا)", items: techniqueEntries.filter((entry) => entry.familySlug === "chagi") },
    { group: "ماکی (دفاع ها)", items: techniqueEntries.filter((entry) => entry.familySlug === "maki") },
    { group: "جیروگی (ضربه های دست)", items: techniqueEntries.filter((entry) => entry.familySlug === "jirugi" && !isChigi(entry)) },
    { group: "چیگی", items: techniqueEntries.filter(isChigi) },
    { group: "سوگی (ایستادن ها)", items: techniqueEntries.filter((entry) => entry.familySlug === "seogi") },
  ].filter((section) => section.items.length > 0);
  const conditionColor = belt.color.toLowerCase() === "#ffffff" || belt.color.toLowerCase() === "#fff" ? "#94a3b8" : belt.color;
  const conditionIconColor = belt.color.toLowerCase() === "#ffffff" || belt.color.toLowerCase() === "#fff" ? "#1f2937" : belt.color;

  return (
    <div className="wrap ref-page">
      <JsonLd data={beltJsonLd(belt, entries)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "کمربندها", path: "/belts" },
          { name: `کمربند ${belt.name}`, path: `/belts/${belt.slug}` },
        ])}
      />
      <ReferenceHero
        eyebrow={BELT_DETAIL_TEXT.eyebrow}
        title={`کمربند ${belt.name}`}
        description={belt.goal}
        crumbs={[
          { name: "خانه", path: "/" },
          { name: "کمربندها", path: "/belts" },
          { name: `کمربند ${belt.name}` },
        ]}
        stats={[
          { value: toFaDigits(beltIndex + 1), label: "مرحله کمربند" },
          { value: toFaDigits(techniqueEntries.length), label: BELT_DETAIL_TEXT.techniqueUnit },
          { value: toFaDigits(poomsaeEntries.length), label: formUnit },
        ]}
        image={FAMILY_IMAGES.poomsae}
      />
      <section aria-label={BELT_DETAIL_TEXT.conditionsTitle} className="belt-conditions">
        <h2>{BELT_DETAIL_TEXT.conditionsTitle}</h2>
        <div className="belt-conditions-grid">
          {belt.conditions.map((condition) => (
            <article key={`${condition.value}-${condition.label}`} className="belt-condition-card" style={{ borderColor: conditionColor }}>
              <span className="belt-condition-head">
                <span className="belt-condition-icon" style={{ background: conditionIconColor }} aria-hidden="true">
                  {condition.icon === "time" ? <CalendarClock className="size-5" /> : condition.icon === "age" ? <Cake className="size-5" /> : condition.icon === "exam" ? <BadgeCheck className="size-5" /> : <ScrollText className="size-5" />}
                </span>
                <b>{condition.value}</b>
              </span>
              <span>{condition.label}</span>
            </article>
          ))}
        </div>
      </section>
      <section aria-label={belt.learningPathTitle} className="ref-note">
        <h2>{belt.learningPathTitle}</h2>
        <p>{belt.learningPathDescription}</p>
      </section>
      <section aria-label={formSectionTitle} className="ref-section">
        <ReferenceSectionHead eyebrow={BELT_DETAIL_TEXT.eyebrow} title={formSectionTitle} />
        {poomsaeEntries.length > 0 ? (
          <ul className="ref-grid m-0 list-none p-0">
            {poomsaeEntries.map((entry) => (
              <li key={`${entry.familySlug}/${entry.item.slug}`} className="min-w-0">
                <TechniqueCard entry={entry} />
              </li>
            ))}
          </ul>
        ) : (
          <p>{BELT_DETAIL_TEXT.formEmpty}</p>
        )}
      </section>
      <section aria-label={BELT_DETAIL_TEXT.techniquesTitle} className="ref-section">
        <ReferenceSectionHead
          eyebrow={BELT_DETAIL_TEXT.eyebrow}
          title={BELT_DETAIL_TEXT.techniquesTitle}
          description={BELT_DETAIL_TEXT.techniquesDescription}
        />
        {techniqueGroups.map((section) => (
          <div key={section.group} className="belt-technique-group">
            <h3>{section.group}<span>{toFaDigits(section.items.length)} فن</span></h3>
            <ul className="ref-grid m-0 list-none p-0">
              {section.items.map((entry) => (
                <li key={`${entry.familySlug}/${entry.item.slug}`} className="min-w-0">
                  <TechniqueCard entry={entry} isNew={entry.isNew} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      {belt.faq.length > 0 ? (
        <section aria-label={BELT_DETAIL_TEXT.faqTitle} className="ref-section">
          <ReferenceSectionHead eyebrow={BELT_DETAIL_TEXT.eyebrow} title={BELT_DETAIL_TEXT.faqTitle} />
          <div className="grid gap-3">
            {belt.faq.map((entry) => (
              <article key={entry.question} className="ref-note">
                <h3>{entry.question}</h3>
                <p>{entry.answer}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}
      <section className="ref-note">
        <h2>یک نکته مهم درباره آزمون</h2>
        <p>{BELTS_PAGE.note}</p>
      </section>
      <nav aria-label={BELT_DETAIL_TEXT.allBeltsLabel} className="ref-chips" style={{ marginTop: "20px" }}>
        {previousBelt ? (
          <Link className="ref-tag" href={`/belts/${previousBelt.slug}`}>
            <ChevronRight aria-hidden="true" className="size-4" />
            {BELT_DETAIL_TEXT.previousLabel}؛ کمربند {previousBelt.name}
          </Link>
        ) : null}
        <Link className="ref-tag" href="/belts">{BELT_DETAIL_TEXT.allBeltsLabel}</Link>
        {nextBelt ? (
          <Link className="ref-tag" href={`/belts/${nextBelt.slug}`}>
            {BELT_DETAIL_TEXT.nextLabel}؛ کمربند {nextBelt.name}
            <ChevronLeft aria-hidden="true" className="size-4" />
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
