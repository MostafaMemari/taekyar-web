import type { PublicSearchKind } from "@/lib/search/public-search-types";

export const swrKeys = {
  adminBarEdit: (pathname: string) => ["admin-bar-edit", pathname] as const,
  dashboardMedia: (query: string, page: number) => ["dashboard-media", query, page] as const,
  dashboardPendingComments: ["dashboard-pending-comments"] as const,
  postComments: (slug: string) => ["post-comments", slug] as const,
  publicSearch: (query: string, kind: PublicSearchKind) =>
    ["public-search", kind, query] as const,
} as const;
