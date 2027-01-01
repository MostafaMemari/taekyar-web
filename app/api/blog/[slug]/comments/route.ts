import { NextResponse } from "next/server";

import { getPostComments } from "@/lib/blog/comments";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const comments = await getPostComments(decodeURIComponent(slug));
  return NextResponse.json(
    { comments },
    {
      headers: {
        "Cache-Control": "public, max-age=15, s-maxage=60, stale-while-revalidate=300",
        "X-Robots-Tag": "noindex, nofollow",
      },
    },
  );
}
