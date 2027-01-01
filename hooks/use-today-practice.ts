"use client";

import { useTodayPracticeStore } from "@/lib/stores/today-practice-store";
import type { TodayPracticeItem } from "@/lib/techniques/today-practice";

export function useTodayPractice(): TodayPracticeItem[] | null {
  return useTodayPracticeStore((state) => (state.hydrated ? state.items ?? [] : null));
}
