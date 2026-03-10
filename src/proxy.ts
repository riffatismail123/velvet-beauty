import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const isAdmin = request.cookies.get("isAdmin")?.value === "true";
  const isAdminRoute = request.nextUrl.pathname.startsWith("/admin");

  if (isAdminRoute && !isAdmin) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/admin/:path*",
};