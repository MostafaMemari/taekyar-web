import type { Metadata } from "next";
import { TodayPractice } from "@/components/techniques/today-practice";
import { buildStaticMetadata } from "@/lib/seo/seo";


export const revalidate = 3600;
export async function generateMetadata(): Promise<Metadata> {
  return buildStaticMetadata({
    title: "تمرین های امروز | تک یار",
    description: "فن هایی که برای تمرین امروز در همین مرورگر نگه داشته ای؛ ببین، مرور کن و هر وقت خواستی حذف کن.",
    path: "/today",
    robots: { index: false, follow: false },
  });
}

export default function TodayPage() {
  return <TodayPractice />;
}
