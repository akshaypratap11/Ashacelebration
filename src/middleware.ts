import { type NextRequest } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { updateSession } from "./lib/supabase/middleware";

const intlMiddleware = createIntlMiddleware(routing);

export default async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Handle admin routes with Supabase Auth & RLS middleware
  if (pathname.startsWith("/admin")) {
    return await updateSession(request);
  }

  // Handle public i18n routes
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    // Public routes (except api, _next, _vercel, static assets)
    "/((?!api|_next|_vercel|.*\\..*).*)",
    // Admin routes
    "/admin/:path*",
  ],
};
