import { AppIntro } from "@/components/home/reference/app-intro";
import { BeltPath } from "@/components/home/reference/belt-path";
import { ReferenceFamilies } from "@/components/home/reference/families";
import { ReferenceTools } from "@/components/home/reference/tools";
import { Hero } from "@/components/home/hero/hero";
import { BlogPreview } from "@/components/home/blog-preview/blog-preview";
import { Faq } from "@/components/home/faq/faq";
import { Section } from "@/components/shared/section";
import { FAMILIES_SECTION, TOOLS_SECTION } from "@/data/home/reference";
import { BELTS_SECTION } from "@/data/home/landing";
import { getSiteSettings } from "@/lib/site/site-settings";

export default async function Home() {
  const settings = await getSiteSettings();

  return (
    <>
      <Hero appDownloadUrl={settings.appDownloadUrl} />
      <Section id="belts" className="bg-slate-50">
        <div className="max-w-2xl">
          <h2 className="text-balance font-heading text-3xl leading-snug text-slate-950 sm:text-4xl sm:leading-snug">
            {BELTS_SECTION.title}
          </h2>
          <p className="mt-4 text-[15px] leading-8 text-slate-600">{BELTS_SECTION.description}</p>
        </div>
        <div className="mt-10">
          <BeltPath />
        </div>
      </Section>
      <Section id="families" className="bg-white">
        <div className="max-w-2xl">
          <h2 className="text-balance font-heading text-3xl leading-snug text-slate-950 sm:text-4xl sm:leading-snug">
            {FAMILIES_SECTION.title}
          </h2>
          <p className="mt-4 text-[15px] leading-8 text-slate-600">{FAMILIES_SECTION.description}</p>
        </div>
        <div className="mt-10">
          <ReferenceFamilies />
        </div>
      </Section>
      <Section id="tools" className="bg-slate-50">
        <div className="max-w-2xl">
          <h2 className="text-balance font-heading text-3xl leading-snug text-slate-950 sm:text-4xl sm:leading-snug">
            {TOOLS_SECTION.title}
          </h2>
          <p className="mt-4 text-[15px] leading-8 text-slate-600">{TOOLS_SECTION.description}</p>
        </div>
        <div className="mt-10">
          <ReferenceTools />
        </div>
      </Section>
      <BlogPreview />
      <Section className="bg-white">
        <AppIntro appDownloadUrl={settings.appDownloadUrl} />
      </Section>
      <Faq />
    </>
  );
}
