import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  ChevronLeft,
  ClipboardCheck,
  Dumbbell,
  Lightbulb,
  ListChecks,
  PlayCircle,
  TriangleAlert,
} from "lucide-react";

import { AddToToday } from "@/components/techniques/add-to-today";
import { SpaceShell } from "@/components/reference/space-shell";
import { SpaceTechnique } from "@/components/reference/space-technique";
import { getSiteSettings } from "@/lib/site/site-settings";
import { JsonLd } from "@/components/shared/json-ld";
import { Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { breadcrumbJsonLd } from "@/lib/blog/structured-data";
import { getTechnique, getTechniqueDetail, relatedTechniques, TECHNIQUE_RECORDS } from "@/lib/techniques";
import { toFaDigits } from "@/lib/utils";

interface TechniquePageProps {
  params: Promise<{ family: string; slug: string }>;
}

export function generateStaticParams() {
  return TECHNIQUE_RECORDS.map(({ family, item }) => ({ family: family.slug, slug: item.slug }));
}

export async function generateMetadata({ params }: TechniquePageProps): Promise<Metadata> {
  const { family, slug } = await params;
  const record = await getTechnique(family, slug);
  if (!record) return { title: "فن یافت نشد" };
  return {
    title: `${record.item.name} | آموزش فن تکواندو`,
    description: `${record.item.name} (${record.item.latin}) از خانواده ${record.family.name}؛ گام‌های اجرا، اشتباه‌های رایج، تمرین اصلاحی و دوز تمرین.`,
    alternates: { canonical: record.href },
  };
}

export default async function TechniquePage({ params }: TechniquePageProps) {
  const { family: familySlug, slug } = await params;
  const record = await getTechnique(familySlug, slug);
  if (!record) notFound();

  const { family, item } = record;
  if (familySlug === "chagi" && slug === "dollyo-chagi") {
    const settings = await getSiteSettings();
    return (
      <SpaceShell appDownloadUrl={settings.appDownloadUrl ?? "https://taekyar-web.vercel.app"}>
        <SpaceTechnique record={record} />
      </SpaceShell>
    );
  }
  const detail = getTechniqueDetail(record);
  const related = await relatedTechniques(record);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خانه", path: "/" },
          { name: "دانشنامه فن‌ها", path: "/techniques" },
          { name: family.name, path: `/techniques/${family.slug}` },
          { name: item.name, path: record.href },
        ])}
      />
      <div className="bg-white">
        <Section spacing="none" containerClassName="pb-10 pt-8 sm:pt-12">
          <nav aria-label="مسیر" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
            <Link href="/" className="hover:text-[#B42332]">خانه</Link>
            <ChevronLeft aria-hidden="true" className="size-3.5 text-slate-300" />
            <Link href="/techniques" className="hover:text-[#B42332]">دانشنامه فن‌ها</Link>
            <ChevronLeft aria-hidden="true" className="size-3.5 text-slate-300" />
            <Link href={`/techniques/${family.slug}`} className="hover:text-[#B42332]">{family.name}</Link>
            <ChevronLeft aria-hidden="true" className="size-3.5 text-slate-300" />
            <span aria-current="page" className="font-bold text-slate-900">{item.name}</span>
          </nav>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-[#CD2E3A] text-white hover:bg-[#CD2E3A]">{family.name} · {family.group}</Badge>
                <Badge variant="outline" className="border-[#0047A0]/25 text-[#0047A0]">کمربند {item.belt}</Badge>
                <Badge variant="secondary">سطح {item.level}</Badge>
                {item.uses.map((use) => (
                  <Badge key={use} variant="outline">{use}</Badge>
                ))}
              </div>
              <h1 className="mt-5 font-heading text-5xl leading-[1.2] text-slate-950 sm:text-6xl">{item.name}</h1>
              <p className="mt-3 text-lg font-bold text-slate-500">
                <span dir="ltr">{item.latin}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
                {item.korean}
              </p>
              <p className="mt-6 max-w-3xl text-[15px] leading-9 text-slate-600">{detail.summary}</p>
              {item.videoUrl ? (
                <video
                  className="mt-6 aspect-video w-full max-w-3xl rounded-2xl bg-slate-950 object-cover"
                  src={item.videoUrl}
                  poster={item.image ?? undefined}
                  controls
                  playsInline
                />
              ) : item.image ? (
                <Image
                  className="mt-6 aspect-video w-full max-w-3xl rounded-2xl object-cover"
                  src={item.image}
                  alt={item.imageAlt ?? item.name}
                  width={960}
                  height={540}
                  unoptimized
                />
              ) : null}
            </div>

            <Card className="overflow-hidden border-slate-800 bg-slate-950 text-white shadow-xl">
              <div aria-hidden="true" className="flex h-2">
                <span className="flex-1 bg-[#CD2E3A]" />
                <span className="flex-1 bg-white" />
                <span className="flex-1 bg-[#0047A0]" />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <PlayCircle aria-hidden="true" className="size-6 text-[#F2A7AD]" />
                  فازهای حرکت
                </CardTitle>
                <CardDescription className="leading-7 text-slate-300">
                  ویدیوی آموزشی این فن در فاز محتوا اضافه می‌شود؛ تا آن زمان فازها را همین‌جا قدم‌به‌قدم تمرین کن.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3">
                  {detail.phases.map((phase, index) => (
                    <li key={phase.title} className="flex gap-3 rounded-2xl bg-white/5 p-4">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-black text-slate-950">
                        {toFaDigits(index + 1)}
                      </span>
                      <span>
                        <span className="block text-sm font-black">{phase.title}</span>
                        <span className="mt-1 block text-[13px] leading-7 text-slate-300">{phase.description}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="mt-5 rounded-2xl bg-white p-4 text-slate-900">
                  <AddToToday techniqueName={item.name} />
                </div>
              </CardContent>
            </Card>
          </div>
        </Section>

        <Section spacing="none" containerClassName="pb-14">
          <div className="grid gap-5 lg:grid-cols-2">
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl text-slate-950">
                  <ListChecks aria-hidden="true" className="size-5 text-[#CD2E3A]" />
                  گام‌های اجرا
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-4">
                  {detail.steps.map((step, index) => (
                    <li key={`${step.title ?? ""}-${index}`} className="flex gap-3 text-sm leading-8 text-slate-600">
                      <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#CD2E3A]/10 text-xs font-black text-[#B42332]">
                        {toFaDigits(index + 1)}
                      </span>
                      <span>
                        {step.title ? <span className="block font-black text-slate-900">{step.title}</span> : null}
                        {step.description}
                      </span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-slate-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl text-slate-950">
                  <Lightbulb aria-hidden="true" className="size-5 text-[#0047A0]" />
                  نقاط کلیدی مربی
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {detail.coachPoints.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-8 text-slate-600">
                      <BadgeCheck aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-[#0047A0]" />
                      {point}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-7 text-sm font-black text-slate-950">ترکیب‌های پیشنهادی</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {detail.combinations.map((combination) => {
                    const label = Array.isArray(combination) ? combination.join(" ← ") : combination;
                    return (
                      <Badge key={label} variant="outline" className="bg-white px-3 py-1">{label}</Badge>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-5 border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl text-slate-950">
                <TriangleAlert aria-hidden="true" className="size-5 text-[#CD2E3A]" />
                اشتباه‌های رایج و تمرین اصلاحی
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {detail.mistakes.map((mistake) => (
                  <div key={mistake.title} className="rounded-2xl border border-slate-200 p-5">
                    <h3 className="font-black text-slate-950">{mistake.title}</h3>
                    {mistake.description ? (
                      <p className="mt-2 text-sm leading-8 text-slate-600">{mistake.description}</p>
                    ) : null}
                    <p className="mt-2 text-sm leading-8 text-slate-600">{mistake.fix}</p>
                    {mistake.drill ? (
                      <p className="mt-3 rounded-xl bg-[#0047A0]/5 px-3 py-2 text-[13px] font-bold leading-7 text-[#0047A0]">
                        تمرین اصلاحی: {mistake.drill}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl text-slate-950">
                  <Dumbbell aria-hidden="true" className="size-5 text-[#0047A0]" />
                  دوز تمرین
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="divide-y divide-slate-100">
                  {detail.dose.map((dose) => (
                    <li key={dose.level} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                      <span className="font-black text-slate-900">{dose.level}</span>
                      <span className="text-slate-600">{dose.prescription}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-slate-950 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <ClipboardCheck aria-hidden="true" className="size-5 text-[#F2A7AD]" />
                  چک‌لیست تسلط
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {detail.mastery.map((itemText) => (
                    <li key={itemText} className="flex gap-2 text-sm leading-8 text-slate-200">
                      <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-sm border border-white/50" />
                      {itemText}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-10">
            <h2 className="font-heading text-2xl text-slate-950">فن‌های مرتبط در خانواده {family.name}</h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              {related.map(({ item: relatedItem, href }) => (
                <li key={href}>
                  <Link href={href} className="group block h-full rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#CD2E3A]/35">
                    <span className="text-xs font-bold text-slate-500">{relatedItem.korean} · کمربند {relatedItem.belt}</span>
                    <span className="mt-2 block font-heading text-lg text-slate-950">{relatedItem.name}</span>
                    <span className="mt-2 block text-[13px] leading-7 text-slate-600">{relatedItem.hint}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#B42332]">
                      دیدن فن
                      <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="outline" className="h-11 rounded-xl">
                <Link href={`/techniques/${family.slug}`}>همه فن‌های {family.name}</Link>
              </Button>
              <Button asChild variant="ghost" className="h-11 rounded-xl">
                <Link href="/techniques">دانشنامه فن‌ها</Link>
              </Button>
            </div>
          </div>
        </Section>
      </div>
    </>
  );
}
