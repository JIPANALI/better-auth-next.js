// middleware.ts (project root or src/middleware.ts)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Protected areas
const PROTECTED = ["/dashboard", "/settings", "/orders"];

// Better Auth default cookie
const SESSION_COOKIE = "better-auth.session_token";

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const hasSession = req.cookies.has(SESSION_COOKIE);

  // 1) Auth pages: if already signed in, send to dashboard
  if (pathname === "/sign-in" || pathname === "/sign-up") {
    return hasSession
      ? NextResponse.redirect(new URL("/dashboard", req.nextUrl.origin))
      : NextResponse.next();
  }

  // 2) Protected areas: require session
  const needsAuth = PROTECTED.some((p) => pathname.startsWith(p));
  if (needsAuth && !hasSession) {
    const url = new URL("/sign-in", req.nextUrl.origin);
    // Preserve full return path with query
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }

  // 3) Everything else
  return NextResponse.next();
}

// Run only where needed
export const config = {
  matcher: [
    "/sign-in",
    "/sign-up",
    "/dashboard/:path*",
    "/settings/:path*",
    "/orders/:path*",
  ],
};
