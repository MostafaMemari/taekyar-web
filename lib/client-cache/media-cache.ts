import type { ScopedMutator } from "swr";

export function invalidateDashboardMedia(mutate: ScopedMutator) {
  return mutate(
    (key) => Array.isArray(key) && key[0] === "dashboard-media",
    undefined,
    { revalidate: true },
  );
}
