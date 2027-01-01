"use client";

import { useState } from "react";
import { CalendarPlus, Check } from "lucide-react";

import { Button } from "@/components/ui/button";

export function AddToToday({ techniqueName }: { techniqueName: string }) {
  const [added, setAdded] = useState(false);

  function add() {
    const key = "taekyar-today-techniques";
    try {
      const current = JSON.parse(window.localStorage.getItem(key) ?? "[]") as string[];
      if (!current.includes(techniqueName)) {
        window.localStorage.setItem(key, JSON.stringify([...current, techniqueName]));
      }
    } catch {
      window.localStorage.setItem(key, JSON.stringify([techniqueName]));
    }
    setAdded(true);
  }

  return (
    <div>
      <Button
        type="button"
        size="lg"
        onClick={add}
        disabled={added}
        className="h-12 w-full rounded-xl bg-[#CD2E3A] font-extrabold text-white hover:bg-[#B42332] disabled:bg-emerald-600 disabled:opacity-100"
      >
        {added ? <Check aria-hidden="true" /> : <CalendarPlus aria-hidden="true" />}
        {added ? "به تمرین امروز اضافه شد" : "به تمرین امروز اضافه کن"}
      </Button>
      <p className="mt-3 text-center text-xs leading-6 text-slate-500">
        در این فاز روی همین مرورگر ذخیره می شود؛ همگام سازی با اپ در فاز بعد وصل می شود.
      </p>
    </div>
  );
}
