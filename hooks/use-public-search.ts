"use client";

import useSWR from "swr";

import { jsonFetcher } from "@/lib/client-cache/fetcher";
import { swrKeys } from "@/lib/client-cache/swr-keys";
import type {
  PublicSearchKind,
  PublicSearchResponse,
} from "@/lib/search/public-search-types";
import { useDebouncedValue } from "./use-debounced-value";

export function usePublicSearch(query: string, kind: PublicSearchKind = "all") {
  const normalizedQuery = query.replace(/\s+/g, " ").trim().slice(0, 80);
  const debouncedQuery = useDebouncedValue(normalizedQuery, 250);
  const enabled = debouncedQuery.length >= 2;
  const params = new URLSearchParams({ q: debouncedQuery, kind, limit: "8" });
  const { data, error, isLoading, isValidating } = useSWR<PublicSearchResponse>(
    enabled ? swrKeys.publicSearch(debouncedQuery, kind) : null,
    () => jsonFetcher<PublicSearchResponse>(`/api/search?${params.toString()}`),
    {
      dedupingInterval: 30000,
      keepPreviousData: true,
      revalidateOnFocus: false,
    },
  );
  const isCurrent = data?.query === debouncedQuery;
  return {
    results: enabled && isCurrent ? data.results : [],
    error,
    isLoading: enabled && (isLoading || !isCurrent),
    isValidating,
  };
}
