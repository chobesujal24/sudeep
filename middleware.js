import { NextResponse } from "next/server";

/*
 * Enforce lowercase, canonical URLs.
 * Mixed-case slugs entered earlier (LED-FLOOD-LIGHT-150W, Stadium-mast) would
 * otherwise create duplicate URLs; 301 them to the lowercase form.
 * Static assets (PDFs, images — some with uppercase file names) and API
 * routes are excluded.
 */
const FILE_EXTENSION = /\.[a-z0-9]{2,5}$/i;

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (
    pathname === "/" ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    FILE_EXTENSION.test(pathname)
  ) {
    return NextResponse.next();
  }

  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return NextResponse.next();
  }

  if (decoded !== decoded.toLowerCase()) {
    const url = request.nextUrl.clone();
    url.pathname = decoded.toLowerCase();
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|api|favicon.ico).*)"],
};
