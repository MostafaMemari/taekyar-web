"use client";

import { useEffect, type ReactNode } from "react";
import { SWRConfig } from "swr";
import { subscribeToStorageKeys } from "@/lib/stores/persist-storage";
import { MASTERY_KEY_PREFIX, useMasteryStore } from "@/lib/stores/mastery-store";
import { THEME_KEY, useThemeStore } from "@/lib/stores/theme-store";
import { useTodayPracticeStore } from "@/lib/stores/today-practice-store";
import { LEGACY_TODAY_KEY, TODAY_KEY } from "@/lib/techniques/today-practice";

export function AppProviders({ children }: { children: ReactNode }) {
  useEffect(() => {
    const rehydrateToday = () => void useTodayPracticeStore.persist.rehydrate();
    const rehydrateTheme = () => void useThemeStore.persist.rehydrate();
    const rehydrateMastery = (event: StorageEvent) => {
      if (event.key === null || event.key.startsWith(MASTERY_KEY_PREFIX)) {
        void useMasteryStore.persist.rehydrate();
      }
    };
    const unsubscribeToday = subscribeToStorageKeys([TODAY_KEY, LEGACY_TODAY_KEY], rehydrateToday);
    const unsubscribeTheme = subscribeToStorageKeys([THEME_KEY], rehydrateTheme);
    window.addEventListener("storage", rehydrateMastery);
    return () => {
      unsubscribeToday();
      unsubscribeTheme();
      window.removeEventListener("storage", rehydrateMastery);
    };
  }, []);

  return (
    <SWRConfig
      value={{
        dedupingInterval: 5000,
        errorRetryCount: 2,
        revalidateOnFocus: false,
        revalidateOnReconnect: true,
      }}
    >
      {children}
    </SWRConfig>
  );
}
