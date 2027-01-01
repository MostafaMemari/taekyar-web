import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SpaceShell } from "@/components/reference/space-shell";
import { SpaceTechnique } from "@/components/reference/space-technique";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd } from "@/lib/blog/structured-data";
import { getSiteSettings } from "@/lib/site/site-settings";
import { getTechnique, TECHNIQUE_RECORDS } from "@/lib/techniques";

interface TechniquePageProps {
  params: Promise<{ family: string; slug: string }>;
}

export function generateStaticParams() {
  return TECHNIQUE_RECORDS.map(({ family, item }) => ({ family: family.slug, slug: item.slug }));
}

export async function generateMetadata({ params }: TechniquePageProps): Promise<Metadata> {
  const { family, slug } = await params;
  const record = await getTechnique(family, slug);
  if (!record) return { title: "فن یافت نشد" };
  return {
    title: `${record.item.name} | آموزش فن تکواندو`,
    description: record.detail.summary,
    alternates: { canonical: record.href },
  };
}

export default async function TechniquePage({ params }: TechniquePageProps) {
  const { family: familySlug, slug } = await params;
  const record = await getTechnique(familySlug, slug);
  if (!record) notFound();
  const settings = await getSiteSettings();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "فن ها و پومسه", path: "/techniques" },
          { name: record.family.name, path: `/techniques/${record.family.slug}` },
          { name: record.item.name, path: record.href },
        ])}
      />
      <SpaceShell appDownloadUrl={settings.appDownloadUrl ?? ""} siteName={settings.siteName} logoUrl={settings.logo.url} logoAlt={settings.logo.alt} socials={settings.socials}>
        <SpaceTechnique record={record} />
      </SpaceShell>
    </>
  );
}
