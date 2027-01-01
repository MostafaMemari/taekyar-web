import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { PATHNAME_HEADER } from "@/lib/routes";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth/session";

export function proxy(request: NextRequest) {
  const session = verifySessionToken(request.cookies.get(SESSION_COOKIE_NAME)?.value);
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/dashboard") && !session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", `${pathname}${request.nextUrl.search}`);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname === "/login" && session) {
    const next = request.nextUrl.searchParams.get("next");
    const destination =
      next && next.startsWith("/dashboard") && !next.startsWith("//") ? next : "/dashboard";
    return NextResponse.redirect(new URL(destination, request.url));
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(PATHNAME_HEADER, pathname);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/", "/about", "/contact", "/blog", "/blog/:path*", "/dashboard/:path*", "/login"],
};
