"use client";

import useSWR from "swr";

import { jsonFetcher } from "@/lib/client-cache/fetcher";
import { swrKeys } from "@/lib/client-cache/swr-keys";

interface PendingCommentsResponse {
  pendingCount: number;
}

export function usePendingComments(fallbackCount: number): number {
  const { data } = useSWR<PendingCommentsResponse>(
    swrKeys.dashboardPendingComments,
    () => jsonFetcher<PendingCommentsResponse>("/api/dashboard/pending-comments"),
    {
      fallbackData: { pendingCount: fallbackCount },
      dedupingInterval: 15000,
      refreshInterval: 60000,
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
    },
  );
  return data?.pendingCount ?? fallbackCount;
}
