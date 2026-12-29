import { NextResponse } from "next/server";
// Keeps one public address: the custom domain in NEXT_PUBLIC_SITE_URL.
// - *.vercel.app (production) and the www/non-www twin redirect to it
// - any other address (previews, staging) is served with "noindex"
const SITE = process.env.NEXT_PUBLIC_SITE_URL;
export function middleware(req) {
  if (!SITE) return NextResponse.next();
  const host = (req.headers.get("host") || "").toLowerCase();
  const main = new URL(SITE).host;
  if (host === main || host.startsWith("localhost") || host.startsWith("127.0.0.1")) return NextResponse.next();
  const twin = main.startsWith("www.") ? main.slice(4) : "www." + main;
  const prodVercel = host.endsWith(".vercel.app") && process.env.VERCEL_ENV === "production";
  if (host === twin || prodVercel) return NextResponse.redirect(new URL(req.nextUrl.pathname + req.nextUrl.search, SITE), 308);
  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
