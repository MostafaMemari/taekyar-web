export type PublicSearchKind = "all" | "technique" | "article";

export interface PublicSearchResult {
  id: string;
  kind: Exclude<PublicSearchKind, "all">;
  title: string;
  subtitle: string;
  badge: string;
  href: string;
}

export interface PublicSearchResponse {
  query: string;
  results: PublicSearchResult[];
}
