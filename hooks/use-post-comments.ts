"use client";

import useSWR from "swr";

import type { PostComment } from "@/data/blog/comments";
import { jsonFetcher } from "@/lib/client-cache/fetcher";
import { swrKeys } from "@/lib/client-cache/swr-keys";

interface PostCommentsResponse {
  comments: PostComment[];
}

export function usePostComments(slug: string, fallbackData: PostComment[]) {
  const { data } = useSWR<PostCommentsResponse>(
    swrKeys.postComments(slug),
    () => jsonFetcher<PostCommentsResponse>(`/api/blog/${encodeURIComponent(slug)}/comments`),
    {
      fallbackData: { comments: fallbackData },
      dedupingInterval: 15000,
      refreshInterval: 60000,
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
    },
  );
  return data?.comments ?? fallbackData;
}
