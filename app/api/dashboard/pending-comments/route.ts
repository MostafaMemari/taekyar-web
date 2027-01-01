import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth/auth";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json(
      { error: "unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }
  const pendingCount = await prisma.comment.count({ where: { status: "PENDING" } });
  return NextResponse.json(
    { pendingCount },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
