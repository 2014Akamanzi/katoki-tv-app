import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COOKIE_NAME = "katoki_tv_access";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // allow these always
  if (
    pathname.startsWith("/access") ||
    pathname.startsWith("/api/access") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/robots.txt") ||
    pathname.startsWith("/sitemap") ||
    pathname.startsWith("/assets")
  ) {
    return NextResponse.next();
  }

  // if already unlocked, allow
  const has = req.cookies.get(COOKIE_NAME)?.value === "1";
  if (has) return NextResponse.next();

  // otherwise go to /access
  const url = req.nextUrl.clone();
  url.pathname = "/access";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
