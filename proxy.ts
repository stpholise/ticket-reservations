import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Redirect /dashboard to /dashboard/events/all
  if (pathname === "/dashboard" || pathname === "/dashboard/events") {
    return NextResponse.redirect(new URL("/dashboard/events/all", request.url));
  }
  if (pathname === "/dashboard/account") {
    return NextResponse.redirect(
      new URL("/dashboard/account/profile", request.url),
    );
  }

  // Redirect / to /home
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard", "/dashboard/events", "/dashboard/account", "/dashboard/account/profile"],
};
