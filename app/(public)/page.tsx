import type { Metadata } from "next";
import { buildStaticMetadata } from "@/lib/seo/seo";

import { SpaceHome } from "@/components/reference/space-home";
import { SpaceShell } from "@/components/reference/space-shell";
import { getSiteSettings } from "@/lib/site/site-settings";
import { getMenuTree } from "@/lib/site/menu";
import { getTechniqueSearchItems } from "@/lib/techniques";
import { getLatestBlogPosts } from "@/lib/blog/posts";
import { getBeltPages } from "@/lib/belts";


export const revalidate = 3600;
export async function generateMetadata(): Promise<Metadata> {
  return buildStaticMetadata({ title: "مرجع تکواندو", description: "مرجع فارسی تکواندو؛ آموزش فن ها، فرم ها و پومسه، مسیر کمربندها، مقاله های آموزشی و معرفی اپ تک یار.", path: "/", keywords: "تکواندو, آموزش تکواندو, فن های تکواندو, فرم تکواندو, پومسه کوریو, کمربند تکواندو" });
}

export default async function Home() {
  const [settings, searchItems, latestPosts, belts, headerMenu, mobileMenu, footerQuickMenu, footerBlogMenu] = await Promise.all([getSiteSettings(), getTechniqueSearchItems(), getLatestBlogPosts(3), getBeltPages(), getMenuTree("HEADER_DESKTOP"), getMenuTree("HEADER_MOBILE"), getMenuTree("FOOTER_QUICK"), getMenuTree("FOOTER_BLOG")]);
  const articles = latestPosts?.map((post) => ({ slug: post.slug, title: post.title, excerpt: post.excerpt, category: post.category, readTimeMinutes: post.readTimeMinutes, coverImage: post.coverImage ?? post.categoryImage, coverImageAlt: post.coverImageAlt })) ?? null;
  const appDownloadUrl = settings.appDownloadUrl ?? "";
  return (
    <SpaceShell appDownloadUrl={appDownloadUrl} siteName={settings.siteName} siteDescription={settings.siteDescription} logoUrl={settings.logo.url} logoAlt={settings.logo.alt} socials={settings.socials} headerMenu={headerMenu} mobileMenu={mobileMenu} footerQuickMenu={footerQuickMenu} footerBlogMenu={footerBlogMenu}>
      <SpaceHome appDownloadUrl={appDownloadUrl} searchItems={searchItems} articles={articles} belts={belts} />
    </SpaceShell>
  );
}
