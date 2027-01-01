import type { Metadata } from "next";
import { buildStaticMetadata } from "@/lib/seo/seo";
import { Handshake, PenLine, Store } from "lucide-react";

import { JsonLd } from "@/components/shared/json-ld";
import {
  ReferenceCta,
  ReferenceHero,
  ReferenceSectionHead,

} from "@/components/reference/reference-ui";
import { breadcrumbJsonLd } from "@/lib/blog/structured-data";
import { FAMILY_IMAGES } from "@/lib/media/reference-images";
import { toFaDigits } from "@/lib/utils";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return buildStaticMetadata({ title: "همکاری با تک یار", description: "مربی هستی، باشگاه داری یا محصولی مرتبط با تکواندو عرضه می کنی؟ پیشنهاد همکاری ات را برای تک یار بفرست تا بررسی شود.", path: "/collab", keywords: "همکاری با تک یار, مربی تکواندو, باشگاه تکواندو" });
}

const COOP_PATHS = [
  {
    Icon: PenLine,
    title: "مربی ها و مدرس ها",
    description:
      "اگر برنامه تمرینی، نکته فنی یا تجربه باشگاهی داری که برای هنرجوها مفید است، موضوع و نمونه کارت را بفرست تا برای انتشار در مجله تک یار بررسی شود.",
    points: ["موضوع و هدف نوشته یا ویدیو", "سطح کمربند مخاطب", "نام و سابقه مربی"],
  },
  {
    Icon: Store,
    title: "برندها و فروشنده ها",
    description:
      "اگر محصولی مرتبط با تمرین تکواندو داری، مشخصات محصول و نوع همکاری مورد نظرت را بفرست. هر پیشنهاد جداگانه بررسی می شود و انتشار یا معرفی آن به توافق دو طرف بستگی دارد.",
    points: ["مشخصات و کاربرد محصول", "نوع همکاری مورد نظر", "شرایط و زمان بندی پیشنهادی"],
  },
  {
    Icon: Handshake,
    title: "باشگاه ها و آکادمی ها",
    description:
      "اگر باشگاه داری و درباره استفاده از اپ تک یار یا همکاری محتوایی سوال داری، شهر، تعداد شاگردها و نیاز باشگاه را بنویس تا مسیر مناسب با هم بررسی شود.",
    points: ["شهر و مشخصات باشگاه", "تعداد تقریبی شاگردها", "نیاز یا پیشنهاد باشگاه"],
  },
];

const COOP_STEPS = [
  { title: "پیشنهاد را بفرست", description: "از صفحه تماس بنویس چه کسی هستی و چه همکاری در سر داری." },
  { title: "بررسی می کنیم", description: "پیشنهاد را از نظر تناسب با مرجع و مجله تک یار بررسی می کنیم." },
  { title: "درباره جزئیات توافق می کنیم", description: "اگر پیشنهاد مناسب بود، درباره محتوا، زمان بندی و شرایط با هم توافق می کنیم." },
];

export default function CollabPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "همکاری با ما", path: "/collab" },
        ])}
      />
      <div className="wrap ref-page">
        <ReferenceHero
          eyebrow="همکاری با تک یار"
          title="پیشنهاد همکاری داری؟"
          description="تک یار مرجع فارسی فن ها، فرم ها و پومسه تکواندوست و با مربی ها، باشگاه ها و برندهای مرتبط با این ورزش در تماس است. اگر پیشنهادی داری، آن را بفرست تا بررسی شود؛ نتیجه بررسی به تناسب پیشنهاد با مسیر تک یار بستگی دارد."
          korean="협력"
          crumbs={[{ name: "خانه", path: "/" }, { name: "همکاری با ما" }]}
          image={FAMILY_IMAGES.chagi}
        />

        <ul className="ref-grid">
          {COOP_PATHS.map((path) => (
            <li key={path.title} className="ref-card">
              <div className="ref-card-head">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--red)_10%,transparent)] text-[var(--red)]">
                  <path.Icon className="size-5" aria-hidden="true" />
                </span>
                <h2>{path.title}</h2>
              </div>
              <p>{path.description}</p>
              <ul className="mt-2 space-y-2 border-t border-[var(--line)] pt-4">
                {path.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm font-bold text-[var(--muted-text)]">
                    <span aria-hidden="true" className="size-1.5 shrink-0 rounded-[2px] bg-[var(--red)]" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="ref-section">
          <ReferenceSectionHead eyebrow="مسیر همکاری" title="چطور شروع کنیم؟" />
          <ol className="ref-grid">
            {COOP_STEPS.map((step, index) => (
              <li key={step.title} className="ref-card">
                <div className="ref-card-head">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[var(--red)] text-sm font-black text-white">
                    {toFaDigits(index + 1)}
                  </span>
                  <h3>{step.title}</h3>
                </div>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>

        <ReferenceCta
          title="پیشنهادت را برای ما بفرست"
          description="در پیامت مشخص کن مربی، باشگاه یا برند هستی و همکاری مورد نظرت چیست تا پیشنهاد درست تر بررسی شود."
          actionLabel="ارسال پیشنهاد همکاری"
          actionHref="/contact?subject=همکاری"
        />
      </div>
    </>
  );
}
