export const swrKeys = {
  adminBarEdit: (pathname: string) => ["admin-bar-edit", pathname] as const,
  dashboardMedia: (query: string, page: number) => ["dashboard-media", query, page] as const,
} as const;
