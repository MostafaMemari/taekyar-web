import { r2PublicUrl } from "@/lib/media/r2-url";

export const SPACE_IMAGE_1 = r2PublicUrl("uploads/2027/01/space-1.webp");
export const SPACE_IMAGE_2 = r2PublicUrl("uploads/2027/01/space-2.webp");
export const SPACE_IMAGE_3 = r2PublicUrl("uploads/2027/01/space-3.webp");
export const SPACE_IMAGE_4 = r2PublicUrl("uploads/2027/01/space-4.webp");
export const SPACE_IMAGE_5 = SPACE_IMAGE_2;
export const SPACE_IMAGE_6 = SPACE_IMAGE_2;
export const APP_SCREEN_IMAGE = r2PublicUrl("uploads/2027/01/app-screen.webp");
export const BELTS_IMAGE = { src: r2PublicUrl("uploads/2027/01/belts-hero.webp"), alt: "کمربندهای سفید، زرد، سبز، آبی، قرمز و مشکی تکواندو روی دوبوک سفید" };

export const FAMILY_IMAGES: Record<string, { src: string; alt: string }> = {
  chagi: { src: r2PublicUrl("uploads/2027/01/family-chagi.webp"), alt: "تکواندوکار در حال اجرای ضربه پا در مسابقه" },
  maki: { src: r2PublicUrl("uploads/2027/01/family-maki.webp"), alt: "تکواندوکار در حال اجرای دفاع ماکی با ساعد" },
  jirugi: { src: r2PublicUrl("uploads/2027/01/family-jirugi.webp"), alt: "تکواندوکار در حال اجرای ضربه دست جیروگی" },
  poomsae: { src: r2PublicUrl("uploads/2027/01/family-poomsae.webp"), alt: "تکواندوکار در حال اجرای پومسه" },
  seogi: { src: r2PublicUrl("uploads/2027/01/family-seogi.webp"), alt: "تکواندوکار در نشست سوگی روی تشک" },
};
