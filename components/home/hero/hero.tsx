import Link from "next/link";
import { ArrowLeft, BookOpenCheck, Download } from "lucide-react";

import { TechniqueSearch } from "@/components/home/reference/technique-search";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { REFERENCE_HERO } from "@/data/home/reference";
import { BELT_LEVELS } from "@/data/shared/belts";
import { TECHNIQUE_FAMILIES } from "@/data/techniques";
import { toFaDigits } from "@/lib/utils";

interface HeroProps {
  appDownloadUrl?: string | null;
}

export function Hero({ appDownloadUrl }: HeroProps) {
  const total = TECHNIQUE_FAMILIES.reduce((sum, family) => sum + family.items.length, 0);
  const stats = [
    { value: toFaDigits(total), label: "فن و فرم در دانشنامه" },
    { value: toFaDigits(TECHNIQUE_FAMILIES.length), label: "خانواده فن" },
    { value: toFaDigits(BELT_LEVELS.length), label: "کمربند تا مشکی" },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div aria-hidden="true" className="absolute inset-y-0 end-0 -z-10 w-1/2 bg-[linear-gradient(135deg,rgba(0,71,160,0.07),rgba(205,46,58,0.07))]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 flex h-1.5">
        {BELT_LEVELS.map((belt) => (
          <span key={belt.slug} className="flex-1 border-b border-black/5" style={{ backgroundColor: belt.color }} />
        ))}
      </div>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-14 pt-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-20 lg:pt-20">
        <div>
          <Badge variant="outline" className="border-[#0047A0]/25 bg-[#0047A0]/5 px-3 py-1 text-[#0047A0]">
            <BookOpenCheck aria-hidden="true" />
            {REFERENCE_HERO.eyebrow}
          </Badge>
          <h1 className="mt-5 text-balance font-heading text-5xl leading-[1.2] text-slate-950 sm:text-6xl sm:leading-[1.15]">
            {REFERENCE_HERO.title}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-9 text-slate-600">
            {REFERENCE_HERO.description}
          </p>
          <div className="mt-8 max-w-2xl">
            <TechniqueSearch />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-xl bg-[#CD2E3A] px-6 font-extrabold text-white hover:bg-[#B42332]">
              <Link href={REFERENCE_HERO.primaryCta.href}>
                {REFERENCE_HERO.primaryCta.label}
                <ArrowLeft aria-hidden="true" />
              </Link>
            </Button>
            {appDownloadUrl ? (
              <Button asChild size="lg" variant="outline" className="h-12 rounded-xl border-slate-300 bg-white px-6 font-bold text-slate-900">
                <a href={appDownloadUrl} target="_blank" rel="noopener noreferrer">
                  <Download aria-hidden="true" />
                  دانلود اپ تک یار
                </a>
              </Button>
            ) : (
              <Button asChild size="lg" variant="outline" className="h-12 rounded-xl border-slate-300 bg-white px-6 font-bold text-slate-900">
                <Link href={REFERENCE_HERO.secondaryCta.href}>{REFERENCE_HERO.secondaryCta.label}</Link>
              </Button>
            )}
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] bg-slate-950 p-6 text-white shadow-[0_32px_70px_-36px_rgba(15,23,42,0.65)] sm:p-8">
            <div aria-hidden="true" className="flex h-2 overflow-hidden rounded-full">
              <span className="flex-1 bg-[#CD2E3A]" />
              <span className="flex-1 bg-white" />
              <span className="flex-1 bg-[#0047A0]" />
            </div>
            <p className="mt-8 text-sm font-bold text-slate-300">فن منتخب امروز</p>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-heading text-4xl leading-snug">دولیو چاگی</h2>
                <p dir="ltr" className="mt-1 text-left text-sm font-semibold tracking-wide text-slate-400">Dollyeo Chagi · 돌려차기</p>
              </div>
              <Badge className="bg-white text-slate-950 hover:bg-white">کمربند سبز</Badge>
            </div>
            <p className="mt-5 leading-8 text-slate-300">
              ضربه گردشی اصلی تکواندو؛ چرخش لگن، ضربه با روی پا و بازگشت سریع به گارد را قدم به قدم یاد بگیر.
            </p>
            <Button asChild size="lg" className="mt-7 h-12 rounded-xl bg-white px-6 font-extrabold text-slate-950 hover:bg-slate-200">
              <Link href="/techniques/poomsae/taegeuk-il-jang">
                دیدن صفحه فن
                <ArrowLeft aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white px-3 py-4 text-center shadow-sm">
                <dd className="text-2xl font-black text-slate-950">{stat.value}</dd>
                <dt className="mt-1 text-[11px] font-bold leading-5 text-slate-500">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
