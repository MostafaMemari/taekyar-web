import { create } from "zustand";

export interface TechniqueFilterState {
  query: string;
  belt: string | null;
  level: string | null;
}

interface TechniqueFilterStore {
  filtersByScope: Record<string, TechniqueFilterState>;
  setFilter: (scope: string, filter: TechniqueFilterState) => void;
  resetFilter: (scope: string) => void;
}

export const useTechniqueFilterStore = create<TechniqueFilterStore>()((set) => ({
  filtersByScope: {},
  setFilter: (scope, filter) =>
    set((state) => ({ filtersByScope: { ...state.filtersByScope, [scope]: filter } })),
  resetFilter: (scope) =>
    set((state) => {
      const filtersByScope = { ...state.filtersByScope };
      delete filtersByScope[scope];
      return { filtersByScope };
    }),
}));
