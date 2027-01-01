import type { Metadata } from "next";
import { buildStaticMetadata } from "@/lib/seo/seo";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd } from "@/lib/blog/structured-data";
import Link from "next/link";
import { CalendarCheck, ChartNoAxesColumn, Route, Users } from "lucide-react";

import { ReferenceCta, ReferenceHero, ReferenceSectionHead } from "@/components/reference/reference-ui";
import { APP_PAGE } from "@/data/reference/pages";
import { getSiteSettings } from "@/lib/site/site-settings";
import { APP_SCREEN_IMAGE } from "@/lib/media/reference-images";
import { toFaDigits } from "@/lib/utils";


export const revalidate = 3600;
const FEATURE_ICONS = [CalendarCheck, Route, Users, ChartNoAxesColumn] as const;

export async function generateMetadata(): Promise<Metadata> {
  return buildStaticMetadata({ title: "اپ تک یار", description: APP_PAGE.description, path: "/app", keywords: "اپ تک یار, اپلیکیشن تکواندو, تمرین تکواندو" });
}

export default async function AppPage() {
  const settings = await getSiteSettings();

  return (
    <div className="wrap ref-page">
      <JsonLd data={breadcrumbJsonLd([{ name: "خانه", path: "/" }, { name: "اپ تک یار", path: "/app" }])} />
      <ReferenceHero
        eyebrow={APP_PAGE.eyebrow}
        title={APP_PAGE.title}
        description={APP_PAGE.description}
        korean="앱"
        crumbs={[{ name: "خانه", path: "/" }, { name: "اپ تک یار" }]}
        image={{ src: APP_SCREEN_IMAGE, alt: "صفحه ورود اپ تک یار" }}
      >
        <div className="ref-actions">
          {settings.appDownloadUrl ? (
            <a className="btn btn-red" href={settings.appDownloadUrl} target="_blank" rel="noopener noreferrer">دانلود اپ تک یار</a>
          ) : (
            <Link className="btn btn-red" href="/contact?subject=اپ تک یار">درباره اپ بپرس</Link>
          )}
          <Link className="btn btn-ghost app-page-ghost" href="/techniques">دیدن مرجع فن ها</Link>
        </div>
      </ReferenceHero>

      <section aria-label="امکانات اپ تک یار">
        <ReferenceSectionHead eyebrow="امکانات" title="در اپ چه کاری انجام می شود؟" description="یادگیری در مرجع می ماند و اجرا و پیگیری روزانه در اپ ادامه پیدا می کند." />
        <ul className="ref-grid-2 app-feature-grid">
          {APP_PAGE.features.map((feature, index) => {
            const Icon = FEATURE_ICONS[index];
            return (
              <li key={feature.title}>
                <article className="ref-card app-feature-card">
                  <div className="ref-card-head">
                    <span className="app-feature-icon"><Icon aria-hidden="true" className="size-5" /></span>
                    <h2>{feature.title}</h2>
                  </div>
                  <p>{feature.description}</p>
                </article>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="ref-section" aria-label="روش استفاده">
        <ReferenceSectionHead eyebrow="مسیر استفاده" title="از خواندن تا تمرین" />
        <ol className="app-step-grid">
          {APP_PAGE.steps.map((step, index) => (
            <li key={step.title} className="ref-card app-step-card">
              <div className="ref-card-head">
                <span className="app-step-number">{toFaDigits(index + 1)}</span>
                <h2>{step.title}</h2>
              </div>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <ReferenceCta
        title="اول یک فن را درست یاد بگیر"
        description="از مرجع فن ها شروع کن؛ بعد همان فن را در تمرین روزانه ادامه بده."
        actionLabel="رفتن به مرجع فن ها"
        actionHref="/techniques"
      />
    </div>
  );
}
