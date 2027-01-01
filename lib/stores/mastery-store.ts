import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  createCustomStorage,
  parseStoredList,
  persistedValue,
  readPersistedState,
} from "./persist-storage";

export const MASTERY_KEY_PREFIX = "taekyar-mastery:";

export function masteryKey(techniqueId: string): string {
  return `${MASTERY_KEY_PREFIX}${techniqueId}`;
}

function readMasteryMap(): Record<string, string[]> {
  const checkedByTechnique: Record<string, string[]> = {};
  try {
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index);
      if (!key?.startsWith(MASTERY_KEY_PREFIX)) continue;
      const techniqueId = key.slice(MASTERY_KEY_PREFIX.length);
      const checked = parseStoredList(window.localStorage.getItem(key), ["checked", "items"]).filter(
        (entry): entry is string => typeof entry === "string",
      );
      checkedByTechnique[techniqueId] = Array.from(
        new Set([...(checkedByTechnique[techniqueId] ?? []), ...checked]),
      );
    }
  } catch {
    return {};
  }
  return checkedByTechnique;
}

interface MasteryState {
  checkedByTechnique: Record<string, string[]>;
  hydrated: boolean;
  toggle: (input: {
    techniqueId: string;
    techniqueName: string;
    entry: string;
    checked: boolean;
    orderedEntries: string[];
  }) => void;
  markHydrated: () => void;
}

export const useMasteryStore = create<MasteryState>()(
  persist(
    (set) => ({
      checkedByTechnique: {},
      hydrated: false,
      toggle: ({ techniqueId, techniqueName, entry, checked, orderedEntries }) =>
        set((state) => {
          const current = new Set([
            ...(state.checkedByTechnique[techniqueId] ?? []),
            ...(techniqueName !== techniqueId ? state.checkedByTechnique[techniqueName] ?? [] : []),
          ]);
          if (checked) {
            current.add(entry);
          } else {
            current.delete(entry);
          }
          const next = orderedEntries.filter((masteryEntry) => current.has(masteryEntry));
          const checkedByTechnique = { ...state.checkedByTechnique, [techniqueId]: next };
          if (techniqueName !== techniqueId) delete checkedByTechnique[techniqueName];
          return { checkedByTechnique };
        }),
      markHydrated: () => set({ hydrated: true }),
    }),
    {
      name: MASTERY_KEY_PREFIX,
      storage: createJSONStorage(() =>
        createCustomStorage({
          read: () => persistedValue({ checkedByTechnique: readMasteryMap() }),
          write: (value) => {
            const state = readPersistedState<{ checkedByTechnique?: Record<string, unknown> }>(value);
            const checkedByTechnique = state?.checkedByTechnique ?? {};
            const nextKeys = new Set(Object.keys(checkedByTechnique).map(masteryKey));
            const staleKeys: string[] = [];
            for (let index = 0; index < window.localStorage.length; index += 1) {
              const key = window.localStorage.key(index);
              if (key?.startsWith(MASTERY_KEY_PREFIX) && !nextKeys.has(key)) staleKeys.push(key);
            }
            for (const key of staleKeys) window.localStorage.removeItem(key);
            for (const [techniqueId, checked] of Object.entries(checkedByTechnique)) {
              const entries = Array.isArray(checked)
                ? checked.filter((entry): entry is string => typeof entry === "string")
                : [];
              window.localStorage.setItem(masteryKey(techniqueId), JSON.stringify(entries));
            }
          },
        }),
      ),
      partialize: (state) => ({ checkedByTechnique: state.checkedByTechnique }),
      merge: (persisted, current) => {
        const state = persisted as Partial<MasteryState> | undefined;
        return {
          ...current,
          checkedByTechnique:
            state?.checkedByTechnique && typeof state.checkedByTechnique === "object"
              ? state.checkedByTechnique
              : {},
        };
      },
      onRehydrateStorage: () => (state) => state?.markHydrated(),
    },
  ),
);
