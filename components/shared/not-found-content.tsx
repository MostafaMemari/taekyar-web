import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

interface NotFoundContentProps {
  hint?: string;
  variant?: "public" | "dashboard";
}

export function NotFoundContent({ hint = "ممکن است نشانی تغییر کرده یا صفحه حذف شده باشد.", variant = "public" }: NotFoundContentProps) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center rounded-[22px] border border-border bg-card px-6 py-14 text-center sm:py-16">
      <p
        aria-hidden="true"
        className="text-[5rem] font-black leading-none text-[var(--red,#cd2e3a)] select-none sm:text-[6.5rem]"
      >
        ۴۰۴
      </p>
      <span aria-hidden="true" className="mt-5 flex h-2 w-24 overflow-hidden rounded-full">
        <span className="flex-1 bg-[var(--red,#cd2e3a)]" />
        <span className="flex-1 bg-[var(--blue,#0047a0)]" />
      </span>
      <h1 className="mt-6 text-balance text-2xl font-black leading-[1.5] sm:text-3xl [.space-ref_&]:text-[1.8rem]">
        {variant === "dashboard" ? "این بخش در پیشخوان پیدا نشد" : "صفحه ای که دنبالش بودی پیدا نشد"}
      </h1>
      <p className="mt-3 max-w-sm text-pretty text-sm leading-7 text-muted-foreground">{hint}</p>
      {variant === "public" ? (
        <form action="/techniques" method="get" className="not-found-search" role="search">
          <label htmlFor="not-found-query" className="sr-only">جستجوی فن</label>
          <input id="not-found-query" name="q" type="search" placeholder="نام فن را بنویس؛ مثلا دولیو چاگی" autoComplete="off" />
          <button type="submit"><Search aria-hidden="true" className="size-4" /> جستجو</button>
        </form>
      ) : null}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild className="h-12 rounded-[14px] px-7 text-sm font-extrabold">
          <Link href={variant === "dashboard" ? "/dashboard" : "/"}>{variant === "dashboard" ? "بازگشت به پیشخوان" : "صفحه اصلی"}</Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="h-12 rounded-[14px] bg-card px-7 text-sm font-extrabold"
        >
          <Link href={variant === "dashboard" ? "/dashboard/techniques" : "/techniques"}>{variant === "dashboard" ? "مدیریت فن ها" : "فن ها و فرم ها"}</Link>
        </Button>
      </div>
      {variant === "public" ? (
        <nav aria-label="صفحه های پیشنهادی" className="not-found-links">
          <Link href="/belts">کمربندها</Link>
          <Link href="/blog">مجله تک یار</Link>
          <Link href="/app">اپ تک یار</Link>
          <Link href="/faq">پرسش های متداول</Link>
        </nav>
      ) : null}
    </div>
  );
}
