import { NextResponse } from "next/server";

import { searchPublicContent } from "@/lib/search/public-search";
import type { PublicSearchKind } from "@/lib/search/public-search-types";

export const runtime = "nodejs";

const KINDS = new Set<PublicSearchKind>(["all", "technique", "article"]);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawKind = searchParams.get("kind") ?? "all";
  const kind = KINDS.has(rawKind as PublicSearchKind) ? (rawKind as PublicSearchKind) : "all";
  const limit = Number(searchParams.get("limit") ?? 8);
  const data = await searchPublicContent(searchParams.get("q") ?? "", kind, limit);
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=30, s-maxage=300, stale-while-revalidate=86400",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
