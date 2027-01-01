import { create } from "zustand";

export type ToastTone = "success" | "error";

export interface ToastItem {
  id: string;
  tone: ToastTone;
  title: string;
  description?: string;
}

export interface ToastInput {
  tone: ToastTone;
  title: string;
  description?: string;
}

interface ToastState {
  toasts: ToastItem[];
  show: (input: ToastInput) => string;
  dismiss: (toastId: string) => void;
}

const TOAST_LIMIT = 1;
const timers = new Map<string, ReturnType<typeof setTimeout>>();
let toastCounter = 0;

export const useToastStore = create<ToastState>()((set, get) => ({
  toasts: [],
  show: (input) => {
    toastCounter += 1;
    const id = `toast-${toastCounter}`;
    set((state) => ({ toasts: [{ id, ...input }, ...state.toasts].slice(0, TOAST_LIMIT) }));
    const timer = setTimeout(() => get().dismiss(id), 5000);
    timers.set(id, timer);
    return id;
  },
  dismiss: (toastId) => {
    const timer = timers.get(toastId);
    if (timer) clearTimeout(timer);
    timers.delete(toastId);
    set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== toastId) }));
  },
}));
