import type { StateStorage } from "zustand/middleware";

export function parseStoredJson(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

export function parseStoredList(raw: string | null, nestedKeys: string[] = []): unknown[] {
  const parsed = parseStoredJson(raw);
  if (Array.isArray(parsed)) return parsed;
  if (parsed && typeof parsed === "object") {
    const record = parsed as Record<string, unknown>;
    for (const key of nestedKeys) {
      if (Array.isArray(record[key])) return record[key];
    }
  }
  return [];
}

export function persistedValue<TState>(state: TState): string {
  return JSON.stringify({ state, version: 0 });
}

export function readPersistedState<TState>(value: string): TState | null {
  const parsed = parseStoredJson(value);
  if (!parsed || typeof parsed !== "object") return null;
  const record = parsed as Record<string, unknown>;
  if (!record.state || typeof record.state !== "object") return null;
  return record.state as TState;
}

export function createCustomStorage(handlers: {
  read: () => string | null;
  write: (value: string) => void;
  remove?: () => void;
}): StateStorage {
  return {
    getItem: () => handlers.read(),
    setItem: (_name, value) => handlers.write(value),
    removeItem: () => handlers.remove?.(),
  };
}

export function subscribeToStorageKeys(keys: string[], onChange: () => void): () => void {
  const listener = (event: StorageEvent) => {
    if (event.key === null || keys.includes(event.key)) onChange();
  };
  window.addEventListener("storage", listener);
  return () => window.removeEventListener("storage", listener);
}
