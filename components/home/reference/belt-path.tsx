"use client";

import { useState } from "react";
import { CheckCircle2, ClipboardCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BELT_LEVELS } from "@/data/shared/belts";
import { cn, toFaDigits } from "@/lib/utils";

export function BeltPath() {
  const [selected, setSelected] = useState(2);
  const belt = BELT_LEVELS[selected];

  return (
    <div>
      <ol className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3" aria-label="مسیر شش کمربند">
        {BELT_LEVELS.map((item, index) => {
          const active = index === selected;
          return (
            <li key={item.slug}>
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-pressed={active}
                className={cn(
                  "w-full rounded-2xl border bg-white p-3 text-start transition-all focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#0047A0]/30 sm:p-4",
                  active ? "border-slate-900 shadow-[0_16px_32px_-22px_rgba(15,23,42,0.45)]" : "border-slate-200 hover:border-slate-400",
                )}
              >
                <span
                  aria-hidden="true"
                  className="block h-2.5 rounded-full border border-black/10"
                  style={{ backgroundColor: item.color }}
                />
                <span className="mt-3 block text-sm font-black text-slate-900">کمربند {item.name}</span>
                <span className="mt-1 block text-[11px] font-medium text-slate-500">
                  مرحله {toFaDigits(index + 1)} از ۶
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <Card className="mt-5 overflow-hidden border-slate-200 bg-white shadow-[0_20px_44px_-30px_rgba(15,23,42,0.4)]">
        <div aria-hidden="true" className="h-2 border-b border-black/5" style={{ backgroundColor: belt.color }} />
        <CardHeader className="gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle className="text-xl text-slate-900">کمربند {belt.name}</CardTitle>
            <Badge className="bg-[#0047A0] text-white hover:bg-[#0047A0]">{belt.slug === "black" ? "فرم و پومسه" : "فرم"}: {belt.poomsae}</Badge>
          </div>
          <p className="text-sm leading-8 text-slate-600">{belt.focus}</p>
        </CardHeader>
        <CardContent className="grid gap-5 md:grid-cols-2">
          <div>
            <h3 className="text-sm font-black text-slate-900">فن های کلیدی این مرحله</h3>
            <ul className="mt-3 space-y-2">
              {belt.techniques.map((technique) => (
                <li key={technique} className="flex items-center gap-2 text-sm text-slate-600">
                  <CheckCircle2 aria-hidden="true" className="size-4 shrink-0 text-[#CD2E3A]" />
                  {technique}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <h3 className="flex items-center gap-2 text-sm font-black text-slate-900">
              <ClipboardCheck aria-hidden="true" className="size-4 text-[#0047A0]" />
              در آزمون چه بررسی می شود؟
            </h3>
            <p className="mt-2 text-sm leading-8 text-slate-600">{belt.exam}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
