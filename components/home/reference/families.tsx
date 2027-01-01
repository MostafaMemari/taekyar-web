import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TECHNIQUE_FAMILIES } from "@/data/techniques";
import { toFaDigits } from "@/lib/utils";

const ACCENTS = ["#CD2E3A", "#0047A0", "#0F766E", "#7C3AED", "#111827"];

export function ReferenceFamilies() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {TECHNIQUE_FAMILIES.map((family, index) => (
        <li key={family.slug}>
          <Card interactive className="h-full border-slate-200 bg-white">
            <div aria-hidden="true" className="h-1.5" style={{ backgroundColor: ACCENTS[index % ACCENTS.length] }} />
            <CardHeader>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle className="text-xl text-slate-950">{family.name}</CardTitle>
                  <p className="mt-1 text-xs font-bold text-slate-500">{family.group} · <span className="opacity-55" dir="ltr">{family.korean}</span></p>
                </div>
                <Badge variant="secondary">{toFaDigits(family.items.length)} {family.slug === "poomsae" ? "فرم" : "فن"}</Badge>
              </div>
              <CardDescription className="leading-7">{family.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <div className="flex flex-wrap gap-1.5">
                {family.items.slice(0, 3).map((item) => (
                  <Link
                    key={item.slug}
                    href={`/techniques/${family.slug}/${item.slug}`}
                    className="rounded-full border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-600 transition-colors hover:border-[#CD2E3A]/40 hover:text-[#B42332]"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <Link href={`/techniques/${family.slug}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#B42332]">
                دیدن همه {family.name}ها
                <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
