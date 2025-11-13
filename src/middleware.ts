import { jwtDecode } from "jwt-decode";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value || null;
  const path = req.nextUrl.pathname;

  const publicPaths = ["/auth/login", "/auth/register"];

  if (!token) {
    const isPublic = publicPaths.includes(path);
    if (!isPublic) {
      const url = new URL("/auth/login", req.url);
      url.searchParams.set("message", "unauthorized");
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  try {
    jwtDecode(token);
  } catch {
    const url = new URL("/auth/login", req.url);
    url.searchParams.set("message", "unauthorized");
    const res = NextResponse.redirect(url);
    res.cookies.delete("token");
    return res;
  }

  if (publicPaths.includes(path)) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/auth/:path*",
    "/dashboard",
    "/dashboard/:path*",
    "/companies/:path*",
  ],
};
