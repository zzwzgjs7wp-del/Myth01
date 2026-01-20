import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { rateLimit } from "@/lib/rate-limit";

const roleHome: Record<string, string> = {
  ADMIN: "/admin",
  RECRUITER: "/recruiter",
  EMPLOYER: "/employer",
  CANDIDATE: "/candidate"
};

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/api/auth") || pathname.startsWith("/api/register")) {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      req.ip ||
      "unknown";
    const rate = rateLimit(`auth:${ip}`, 12, 60_000);
    if (!rate.ok) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }
  }

  const protectedPrefixes = ["/candidate", "/recruiter", "/employer", "/admin"];
  const isProtected = protectedPrefixes.some((p) => pathname.startsWith(p));
  if (!isProtected) return NextResponse.next();

  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = "/auth/login";
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  const role = String((token as { role?: string }).role || "CANDIDATE");
  if (pathname.startsWith("/admin") && role !== "ADMIN") {
    return NextResponse.redirect(new URL(roleHome[role] ?? "/", req.url));
  }
  if (pathname.startsWith("/recruiter") && !["ADMIN", "RECRUITER"].includes(role)) {
    return NextResponse.redirect(new URL(roleHome[role] ?? "/", req.url));
  }
  if (pathname.startsWith("/employer") && !["ADMIN", "EMPLOYER"].includes(role)) {
    return NextResponse.redirect(new URL(roleHome[role] ?? "/", req.url));
  }
  if (pathname.startsWith("/candidate") && !["ADMIN", "CANDIDATE"].includes(role)) {
    return NextResponse.redirect(new URL(roleHome[role] ?? "/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/candidate/:path*",
    "/recruiter/:path*",
    "/employer/:path*",
    "/admin/:path*",
    "/api/auth/:path*",
    "/api/register"
  ]
};
