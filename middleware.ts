import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, isValidSession } from "@/lib/auth";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const ok = await isValidSession(req.cookies.get(ADMIN_COOKIE)?.value);

  if (pathname.startsWith("/admin/login")) {
    return ok ? NextResponse.redirect(new URL("/admin", req.url)) : NextResponse.next();
  }
  if (!ok) return NextResponse.redirect(new URL("/admin/login", req.url));
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
