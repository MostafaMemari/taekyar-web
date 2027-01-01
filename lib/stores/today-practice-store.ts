import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  LEGACY_TODAY_KEY,
  normalizeTodayPracticeItems,
  readTodayPractice,
  TODAY_KEY,
  type TodayPracticeItem,
} from "@/lib/techniques/today-practice";
import { createCustomStorage, persistedValue, readPersistedState } from "./persist-storage";

interface TodayPracticeState {
  items: TodayPracticeItem[] | null;
  hydrated: boolean;
  setItems: (items: TodayPracticeItem[]) => void;
  addItem: (item: TodayPracticeItem) => void;
  removeItem: (item: Pick<TodayPracticeItem, "id" | "name">) => void;
  markHydrated: () => void;
}

export const useTodayPracticeStore = create<TodayPracticeState>()(
  persist(
    (set) => ({
      items: null,
      hydrated: false,
      setItems: (items) => set({ items: normalizeTodayPracticeItems(items) }),
      addItem: (item) =>
        set((state) => ({
          items: normalizeTodayPracticeItems([
            ...(state.items ?? []).filter((entry) => entry.id !== item.id && entry.name !== item.name),
            item,
          ]),
        })),
      removeItem: (item) =>
        set((state) => ({
          items: (state.items ?? []).filter((entry) => entry.id !== item.id && entry.name !== item.name),
        })),
      markHydrated: () =>
        set((state) => ({ hydrated: true, items: state.items ?? [] })),
    }),
    {
      name: TODAY_KEY,
      storage: createJSONStorage(() =>
        createCustomStorage({
          read: () => persistedValue({ items: readTodayPractice() }),
          write: (value) => {
            const state = readPersistedState<{ items?: unknown[] }>(value);
            const items = normalizeTodayPracticeItems(state?.items ?? []);
            window.localStorage.setItem(TODAY_KEY, JSON.stringify(items));
            window.localStorage.removeItem(LEGACY_TODAY_KEY);
          },
          remove: () => {
            window.localStorage.removeItem(TODAY_KEY);
            window.localStorage.removeItem(LEGACY_TODAY_KEY);
          },
        }),
      ),
      partialize: (state) => ({ items: state.items ?? [] }),
      merge: (persisted, current) => {
        const state = persisted as Partial<TodayPracticeState> | undefined;
        return {
          ...current,
          items: normalizeTodayPracticeItems(Array.isArray(state?.items) ? state.items : []),
        };
      },
      onRehydrateStorage: () => (state) => state?.markHydrated(),
    },
  ),
);
