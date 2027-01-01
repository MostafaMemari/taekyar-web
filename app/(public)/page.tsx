import type { Metadata } from "next";

import { SpaceHome } from "@/components/reference/space-home";
import { SpaceShell } from "@/components/reference/space-shell";
import { getSiteSettings } from "@/lib/site/site-settings";
import { getTechniqueSearchItems } from "@/lib/techniques";
import { getLatestBlogPosts } from "@/lib/blog/posts";

export const metadata: Metadata = {
  title: { absolute: "تک یار | مرجع تکواندو" },
  description:
    "مرجع فارسی تکواندو؛ آموزش فن ها و پومسه، مسیر کمربندها، مقاله های آموزشی و معرفی اپ تک یار.",
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [settings, searchItems, latestPosts] = await Promise.all([getSiteSettings(), getTechniqueSearchItems(), getLatestBlogPosts(3)]);
  const articles = latestPosts?.map((post) => ({ slug: post.slug, title: post.title, excerpt: post.excerpt, category: post.category, readTimeMinutes: post.readTimeMinutes, coverImage: post.coverImage ?? post.categoryImage, coverImageAlt: post.coverImageAlt })) ?? null;
  const appDownloadUrl = settings.appDownloadUrl ?? "";
  return (
    <SpaceShell appDownloadUrl={appDownloadUrl} siteName={settings.siteName} logoUrl={settings.logo.url} logoAlt={settings.logo.alt} socials={settings.socials}>
      <SpaceHome appDownloadUrl={appDownloadUrl} searchItems={searchItems} articles={articles} />
    </SpaceShell>
  );
}
