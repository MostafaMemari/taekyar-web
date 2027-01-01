import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SpaceShell } from "@/components/reference/space-shell";
import { SpaceTechnique } from "@/components/reference/space-technique";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, techniqueJsonLd } from "@/lib/blog/structured-data";
import { buildPageMetadata } from "@/lib/seo/seo";
import { resolveSeo } from "@/lib/seo/seo-resolve";
import { getSiteSettings } from "@/lib/site/site-settings";
import { getMenuTree } from "@/lib/site/menu";
import { getTechnique, getTechniqueRecords } from "@/lib/techniques";


export const revalidate = 3600;
interface TechniquePageProps {
  params: Promise<{ family: string; slug: string }>;
}

export async function generateStaticParams() {
  const records = await getTechniqueRecords();
  return records.map(({ family, item }) => ({ family: family.slug, slug: item.slug }));
}

export async function generateMetadata({ params }: TechniquePageProps): Promise<Metadata> {
  const { family, slug } = await params;
  const record = await getTechnique(family, slug);
  if (!record) return { title: "فن یافت نشد", robots: { index: false, follow: false } };
  const seo = resolveSeo(record.seo, {
    title: record.family.slug === "poomsae" ? `${record.item.name} | آموزش ${record.item.slug === "koryo" ? "پومسه" : "فرم"} تکواندو کمربند ${record.item.belt}` : `${record.item.name} | آموزش فن تکواندو`,
    description: record.detail.summary,
    canonicalPath: record.href,
  });
  return buildPageMetadata({
    ...seo,
    keywords: seo.keywords ?? `${record.item.name}, آموزش ${record.item.name}, ${record.item.latin}, ${record.family.slug === "poomsae" ? record.item.slug === "koryo" ? "آموزش پومسه کوریو, پومسه دان" : "آموزش فرم تکواندو, فرم تگوک" : "فن تکواندو"}, کمربند ${record.item.belt} تکواندو, ${record.family.name}`,
    path: record.href,
    imageUrl: null,
    imageAlt: null,
    modifiedTime: record.updatedAt,
  });
}

export default async function TechniquePage({ params }: TechniquePageProps) {
  const { family: familySlug, slug } = await params;
  const record = await getTechnique(familySlug, slug);
  if (!record) notFound();
  const [settings, headerMenu, mobileMenu, footerQuickMenu, footerBlogMenu] = await Promise.all([getSiteSettings(), getMenuTree("HEADER_DESKTOP"), getMenuTree("HEADER_MOBILE"), getMenuTree("FOOTER_QUICK"), getMenuTree("FOOTER_BLOG")]);

  return (
    <>
      <JsonLd data={techniqueJsonLd(record)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "فن ها و فرم ها", path: "/techniques" },
          { name: record.family.name, path: `/techniques/${record.family.slug}` },
          { name: record.item.name, path: record.href },
        ])}
      />
      <SpaceShell appDownloadUrl={settings.appDownloadUrl ?? ""} siteName={settings.siteName} siteDescription={settings.siteDescription} logoUrl={settings.logo.url} logoAlt={settings.logo.alt} socials={settings.socials} headerMenu={headerMenu} mobileMenu={mobileMenu} footerQuickMenu={footerQuickMenu} footerBlogMenu={footerBlogMenu}>
        <SpaceTechnique record={record} />
      </SpaceShell>
    </>
  );
}
