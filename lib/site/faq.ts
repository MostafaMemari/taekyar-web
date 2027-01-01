import { CACHE_TAGS, cachedPublicData } from "@/lib/cache/server-cache";

import { prisma } from "@/lib/prisma";
import { normalizePersianValue } from "@/lib/text/normalize";

export interface PublicFaq {
  id: number;
  question: string;
  answer: string;
}

export const getHomepageFaqs = cachedPublicData(
  "homepage-faqs-v1",
  async (): Promise<PublicFaq[]> => {
    const faqs = await prisma.faq.findMany({
      where: { location: "HOMEPAGE", isActive: true },
      orderBy: [{ order: "asc" }, { id: "asc" }],
      select: { id: true, question: true, answer: true },
    });
    return normalizePersianValue(faqs);
  },
  { tags: [CACHE_TAGS.faqs], fallback: [] },
);

export const getPostFaqs = cachedPublicData(
  "post-faqs-v1",
  async (postId: number): Promise<PublicFaq[]> => {
    const faqs = await prisma.faq.findMany({
      where: { postId, isActive: true },
      orderBy: [{ order: "asc" }, { id: "asc" }],
      select: { id: true, question: true, answer: true },
    });
    return normalizePersianValue(faqs);
  },
  { tags: [CACHE_TAGS.faqs, CACHE_TAGS.posts], fallback: [] },
);

export function faqJsonLd(faqs: PublicFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
