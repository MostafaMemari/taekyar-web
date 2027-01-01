"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  subscribeTodayPractice,
  todayPracticeSnapshot,
  type TodayPracticeItem,
} from "@/lib/techniques/today-practice";

export function useTodayPractice(): TodayPracticeItem[] | null {
  const snapshot = useSyncExternalStore(subscribeTodayPractice, todayPracticeSnapshot, () => null);
  return useMemo(() => {
    if (snapshot === null) return null;
    try {
      return JSON.parse(snapshot) as TodayPracticeItem[];
    } catch {
      return [];
    }
  }, [snapshot]);
}
