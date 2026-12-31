import Link from "next/link";
import { ArrowLeft, CalendarCheck2, CheckCircle2, Download, Smartphone } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_INTRO } from "@/data/home/reference";

export function AppIntro({ appDownloadUrl }: { appDownloadUrl?: string | null }) {
  return (
    <div id="download" className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2">
      <div>
        <Badge variant="outline" className="border-[#CD2E3A]/25 bg-[#CD2E3A]/5 text-[#B42332]">
          <Smartphone aria-hidden="true" />
          {APP_INTRO.eyebrow}
        </Badge>
        <h2 className="mt-5 text-balance font-heading text-3xl leading-snug text-slate-950 sm:text-4xl sm:leading-snug">
          {APP_INTRO.title}
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-9 text-slate-600">{APP_INTRO.description}</p>
        <ul className="mt-6 space-y-3">
          {APP_INTRO.points.map((point) => (
            <li key={point} className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <CheckCircle2 aria-hidden="true" className="size-5 text-[#0047A0]" />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          {appDownloadUrl ? (
            <Button asChild size="lg" className="h-12 rounded-xl bg-slate-950 px-6 font-extrabold text-white hover:bg-slate-800">
              <a href={appDownloadUrl} target="_blank" rel="noopener noreferrer">
                <Download aria-hidden="true" />
                {APP_INTRO.cta}
              </a>
            </Button>
          ) : (
            <Button asChild size="lg" className="h-12 rounded-xl bg-slate-950 px-6 font-extrabold text-white hover:bg-slate-800">
              <Link href="/techniques">
                {APP_INTRO.fallbackCta}
                <ArrowLeft aria-hidden="true" />
              </Link>
            </Button>
          )}
        </div>
      </div>

      <Card className="mx-auto w-full max-w-md overflow-hidden border-slate-800 bg-slate-950 text-white shadow-[0_32px_70px_-36px_rgba(15,23,42,0.7)]">
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <CalendarCheck2 aria-hidden="true" className="size-5 text-[#F2A7AD]" />
              {APP_INTRO.todayTitle}
            </CardTitle>
            <Badge className="bg-[#0047A0] text-white hover:bg-[#0047A0]">کمربند سبز</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {APP_INTRO.todayItems.map((item) => (
              <li key={item.title} className="flex items-center justify-between gap-3 rounded-2xl bg-white/5 px-4 py-3">
                <span className="text-sm font-bold">{item.title}</span>
                <span className="shrink-0 text-xs font-bold text-slate-300">{item.dose}</span>
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-2/3 rounded-full bg-[linear-gradient(to_left,#CD2E3A,#0047A0)]" />
          </div>
          <p className="mt-3 text-xs leading-6 text-slate-400">نمونه نمای تمرین روزانه در اپ؛ برنامه واقعی بر اساس کمربند و هدف تو ساخته می‌شود.</p>
        </CardContent>
      </Card>
    </div>
  );
}
