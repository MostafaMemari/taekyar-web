import type { Metadata } from "next";
import { buildStaticMetadata } from "@/lib/seo/seo";

import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd } from "@/lib/blog/structured-data";
import { FaqSection } from "@/components/faq/faq-section";
import {
  ReferenceCta,
  ReferenceEmpty,
  ReferenceHero,

} from "@/components/reference/reference-ui";
import { getHomepageFaqs } from "@/lib/site/faq";
import { FAQ_INTRO, CONTACT_CARD, FAQS } from "@/data/home/faq";
import { FAMILY_IMAGES } from "@/lib/media/reference-images";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return buildStaticMetadata({ title: FAQ_INTRO.title, description: FAQ_INTRO.description, path: "/faq", keywords: "پرسش های متداول تکواندو, سوال تکواندو" });
}

export default async function FaqPage() {
  const dbFaqs = await getHomepageFaqs();
  const faqs = dbFaqs.length > 0 ? dbFaqs : FAQS.map((faq, index) => ({ id: -(index + 1), ...faq }));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "پرسش های متداول", path: "/faq" },
        ])}
      />
      <div className="wrap ref-page">
        <ReferenceHero
          eyebrow={FAQ_INTRO.eyebrow}
          title={FAQ_INTRO.title}
          description={FAQ_INTRO.description}
          korean="질문"
          crumbs={[{ name: "خانه", path: "/" }, { name: "پرسش های متداول" }]}
          image={FAMILY_IMAGES.maki}
        />

        {faqs.length > 0 ? (
          <div className="mx-auto w-full max-w-4xl">
            <FaqSection
              faqs={faqs}
              eyebrow="پاسخ ها"
              title="پرسش و پاسخ"
            />
          </div>
        ) : (
          <div className="mx-auto w-full max-w-4xl">
            <ReferenceEmpty
              title="هنوز پرسشی ثبت نشده است"
              description="پرسش های متداول به زودی در این صفحه قرار می گیرند. تا آن زمان، سوالت را از صفحه تماس بپرس."
            />
          </div>
        )}

        <ReferenceCta
          title={CONTACT_CARD.title}
          description={CONTACT_CARD.description}
          actionLabel={CONTACT_CARD.cta}
          actionHref={CONTACT_CARD.href}
        />
      </div>
    </>
  );
}
