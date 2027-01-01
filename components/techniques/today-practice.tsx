"use client";

import Link from "next/link";
import { ArrowLeft, CalendarCheck, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useTodayPractice } from "@/hooks/use-today-practice";
import { toast } from "@/hooks/use-toast";
import {
  readTodayPractice,
  todayPracticeHref,
  writeTodayPractice,
  type TodayPracticeItem,
} from "@/lib/techniques/today-practice";
import { toFaDigits } from "@/lib/utils";

export function TodayPractice() {
  const items = useTodayPractice();

  function removeItem(item: TodayPracticeItem) {
    try {
      const next = readTodayPractice().filter((entry) => entry.id !== item.id && entry.name !== item.name);
      writeTodayPractice(next);
      toast({
        tone: "success",
        title: "از تمرین امروز حذف شد",
        description: `${item.name} از فهرست تمرین امروز همین مرورگر حذف شد.`,
      });
    } catch {
      toast({
        tone: "error",
        title: "حذف انجام نشد",
        description: "ذخیره تمرین امروز در این مرورگر انجام نشد.",
      });
    }
  }

  return (
    <div className="wrap ref-page">
      <div className="crumbs">
        <Link href="/">خانه</Link>
        <span aria-hidden="true">‹</span>
        <b style={{ color: "var(--ink)" }}>تمرین امروز</b>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <span className="eyebrow">برنامه تمرین همین مرورگر</span>
          <h1 className="mt-2 text-3xl leading-snug font-black sm:text-4xl">تمرین های امروز</h1>
          <p className="mt-2 max-w-xl text-[0.95rem] leading-8 text-muted-foreground">
            فن هایی که از صفحه هر فن به تمرین امروز اضافه کرده ای اینجا می ماند تا در باشگاه مرورشان کنی. این فهرست فقط در همین مرورگر ذخیره می شود.
          </p>
        </div>
        {items !== null ? (
          <Badge variant="secondary" className="h-9 shrink-0 rounded-full px-4 text-sm font-extrabold">
            <CalendarCheck aria-hidden="true" className="size-4" />
            {toFaDigits(items.length)} تمرین
          </Badge>
        ) : null}
      </div>

      {items === null ? (
        <div className="mt-8 grid gap-3" aria-hidden="true">
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-24 w-full rounded-2xl" />
        </div>
      ) : items.length === 0 ? (
        <Card className="mt-8 border-dashed shadow-none">
          <CardContent className="flex flex-col items-center gap-3 px-6 py-12 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-muted-foreground">
              <CalendarCheck aria-hidden="true" className="size-7" />
            </span>
            <h2 className="text-xl font-black">هنوز تمرینی برای امروز نداری</h2>
            <p className="max-w-md text-sm leading-8 text-muted-foreground">
              از صفحه هر فن روی دکمه «به تمرین امروز اضافه کن» بزن تا فن اینجا دیده شود و روز تمرین گمش نکنی.
            </p>
            <Button asChild size="lg" className="mt-2 h-12 rounded-xl px-6 text-base font-extrabold">
              <Link href="/techniques">
                دیدن فن ها و پومسه
                <ArrowLeft aria-hidden="true" className="size-5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <ul className="mt-8 grid list-none gap-3 p-0">
            {items.map((item) => {
              const href = todayPracticeHref(item);
              return (
                <li key={item.id}>
                  <Card className="shadow-none">
                    <CardContent className="flex flex-wrap items-center gap-3 px-4 py-4 sm:px-5">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                        <CalendarCheck aria-hidden="true" className="size-5" />
                      </span>
                      <div className="min-w-0 flex-1 basis-40">
                        <h2 className="text-lg leading-8 font-black break-words">{item.name}</h2>
                        {item.familyName ? (
                          <p className="text-sm leading-7 text-muted-foreground">خانواده {item.familyName}</p>
                        ) : null}
                      </div>
                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        {href ? (
                          <Button asChild variant="outline" className="h-11 rounded-xl px-4 font-extrabold">
                            <Link href={href}>
                              برگرد به صفحه فن
                              <ArrowLeft aria-hidden="true" className="size-4" />
                            </Link>
                          </Button>
                        ) : (
                          <Button asChild variant="outline" className="h-11 rounded-xl px-4 font-extrabold">
                            <Link href="/techniques">
                              دیدن فن ها
                              <ArrowLeft aria-hidden="true" className="size-4" />
                            </Link>
                          </Button>
                        )}
                        <Button
                          type="button"
                          variant="destructive"
                          className="h-11 rounded-xl px-4 font-extrabold"
                          onClick={() => removeItem(item)}
                          aria-label={`حذف ${item.name} از تمرین امروز`}
                        >
                          <Trash2 aria-hidden="true" className="size-4" />
                          حذف کن
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </li>
              );
            })}
          </ul>
          <div className="mt-6">
            <Button asChild variant="ghost" className="h-11 rounded-xl px-4 font-extrabold">
              <Link href="/techniques">
                فن دیگری هم اضافه کن
                <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
