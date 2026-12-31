import {
  TECHNIQUE_DETAILS,
  TECHNIQUE_FAMILIES,
  type TechniqueDetail,
  type TechniqueFamilyData,
  type TechniqueItem,
} from "@/data/techniques";

export interface TechniqueRecord {
  family: TechniqueFamilyData;
  item: TechniqueItem;
  href: string;
}

export const TECHNIQUE_RECORDS: TechniqueRecord[] = TECHNIQUE_FAMILIES.flatMap((family) =>
  family.items.map((item) => ({
    family,
    item,
    href: `/techniques/${family.slug}/${item.slug}`,
  })),
);

export function getTechnique(familySlug: string, slug: string) {
  return TECHNIQUE_RECORDS.find(
    (record) => record.family.slug === familySlug && record.item.slug === slug,
  );
}

export function getTechniqueDetail(record: TechniqueRecord): TechniqueDetail {
  const detailed = TECHNIQUE_DETAILS[`${record.family.slug}/${record.item.slug}`];
  if (detailed) return detailed;
  const { item, family } = record;
  return {
    summary: `${item.name} از خانواده ${family.name} است. ${item.hint} این صفحه راهنمای پایه اجرای فن است و با تمرین زیر نظر مربی کامل می‌شود.`,
    phases: [
      { title: "آماده‌سازی", description: "در وضعیت شروع بایست، نگاه روی هدف و بدن آماده حرکت بعدی باشد." },
      { title: "اجرا", description: item.hint },
      { title: "پایان و بازگشت", description: "حرکت را کنترل‌شده تمام کن و بدون به‌هم خوردن تعادل به وضعیت آماده برگرد." },
    ],
    steps: [
      "وضعیت شروع و جهت بدن را درست کن.",
      item.hint,
      "در نقطه پایان یک لحظه مکث کن تا مسیر حرکت را حس کنی.",
      "آهسته و کنترل‌شده به وضعیت آماده برگرد.",
      "همین اجرا را با سمت دیگر بدن هم تکرار کن.",
    ],
    coachPoints: [
      "اول دقت مسیر را درست کن، بعد سرعت را بالا ببر.",
      "تنفس را در لحظه اجرا کوتاه و کنترل‌شده بیرون بده.",
      "اگر تعادل به‌هم خورد، دامنه حرکت را کمتر و اجرا را آهسته‌تر کن.",
    ],
    mistakes: [
      {
        title: "عجله در اجرا",
        fix: "حرکت را به بخش‌های کوچک تقسیم کن و هر بخش را جدا تمرین کن.",
        drill: "سه ست شش‌تایی آهسته با مکث در نقطه پایان.",
      },
      {
        title: "از دست رفتن تعادل در پایان",
        fix: "نگاه را روی یک نقطه ثابت نگه دار و بازگشت را بخشی از فن بدان.",
        drill: "اجرا و مکث دوثانیه‌ای در وضعیت آماده، چهار ست هر سمت.",
      },
    ],
    dose: [
      { level: "مبتدی", prescription: "۳ ست × ۶ تکرار هر سمت، استراحت ۶۰ ثانیه" },
      { level: "متوسط", prescription: "۴ ست × ۱۰ تکرار هر سمت، استراحت ۴۵ ثانیه" },
      { level: "پیشرفته", prescription: "۵ ست × ۱۲ تکرار با سرعت کنترل‌شده، استراحت ۴۰ ثانیه" },
    ],
    combinations: [`${item.name} + بازگشت به گارد`, `${item.name} در ترکیب با فن خانواده ${family.name}`],
    mastery: [
      "مسیر حرکت را بدون مکث اضافه اجرا می‌کنم.",
      "در پایان حرکت تعادلم حفظ می‌شود.",
      "هر دو سمت بدن را با کیفیت نزدیک به هم اجرا می‌کنم.",
      "بدون درد مفصلی و با تنفس کنترل‌شده تمرین می‌کنم.",
    ],
  };
}

export function relatedTechniques(record: TechniqueRecord, count = 3) {
  return TECHNIQUE_RECORDS.filter(
    (item) => item.family.slug === record.family.slug && item.item.slug !== record.item.slug,
  ).slice(0, count);
}
