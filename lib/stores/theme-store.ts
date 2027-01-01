import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { createCustomStorage, persistedValue, readPersistedState } from "./persist-storage";

export const THEME_KEY = "taekyar-theme";
export type Theme = "light" | "dark";

function readTheme(): Theme {
  try {
    return window.localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.taekyarTheme = theme;
}

interface ThemeState {
  theme: Theme;
  hydrated: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  markHydrated: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "light",
      hydrated: false,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
      markHydrated: () =>
        set((state) => {
          applyTheme(state.theme);
          return { hydrated: true };
        }),
    }),
    {
      name: THEME_KEY,
      storage: createJSONStorage(() =>
        createCustomStorage({
          read: () => persistedValue({ theme: readTheme() }),
          write: (value) => {
            const state = readPersistedState<{ theme?: unknown }>(value);
            const theme: Theme = state?.theme === "dark" ? "dark" : "light";
            window.localStorage.setItem(THEME_KEY, theme);
            applyTheme(theme);
          },
          remove: () => window.localStorage.removeItem(THEME_KEY),
        }),
      ),
      partialize: (state) => ({ theme: state.theme }),
      merge: (persisted, current) => {
        const state = persisted as Partial<ThemeState> | undefined;
        return { ...current, theme: state?.theme === "dark" ? "dark" : "light" };
      },
      onRehydrateStorage: () => (state) => state?.markHydrated(),
    },
  ),
);
