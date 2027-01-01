import { create } from "zustand";

interface UiState {
  publicMenuOpen: boolean;
  publicToast: string;
  dashboardMenuOpen: boolean;
  dashboardCommandOpen: boolean;
  setPublicMenuOpen: (open: boolean) => void;
  togglePublicMenu: () => void;
  showPublicToast: (message: string) => void;
  setDashboardMenuOpen: (open: boolean) => void;
  setDashboardCommandOpen: (open: boolean) => void;
  toggleDashboardCommand: () => void;
}

let publicToastTimer: ReturnType<typeof setTimeout> | null = null;

export const useUiStore = create<UiState>()((set) => ({
  publicMenuOpen: false,
  publicToast: "",
  dashboardMenuOpen: false,
  dashboardCommandOpen: false,
  setPublicMenuOpen: (publicMenuOpen) => set({ publicMenuOpen }),
  togglePublicMenu: () => set((state) => ({ publicMenuOpen: !state.publicMenuOpen })),
  showPublicToast: (message) => {
    set({ publicToast: message });
    if (publicToastTimer) clearTimeout(publicToastTimer);
    publicToastTimer = setTimeout(() => set({ publicToast: "" }), 3200);
  },
  setDashboardMenuOpen: (dashboardMenuOpen) => set({ dashboardMenuOpen }),
  setDashboardCommandOpen: (dashboardCommandOpen) => set({ dashboardCommandOpen }),
  toggleDashboardCommand: () =>
    set((state) => ({ dashboardCommandOpen: !state.dashboardCommandOpen })),
}));
