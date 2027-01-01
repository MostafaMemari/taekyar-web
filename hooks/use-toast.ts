"use client";

import { useToastStore, type ToastInput } from "@/lib/stores/toast-store";

export type { ToastInput, ToastItem, ToastTone } from "@/lib/stores/toast-store";

export function useToast() {
  const toasts = useToastStore((state) => state.toasts);
  const dismiss = useToastStore((state) => state.dismiss);
  return { toasts, dismiss };
}

export function toast(input: ToastInput): string {
  if (typeof window === "undefined") return "";
  return useToastStore.getState().show(input);
}
