import { NextRequest, NextResponse } from "next/server";
import { loginPath, safeNext } from "@/lib/redirect";
import { ADMIN_ROUTES, PROTECTED_ROUTES, PUBLIC_ONLY_ROUTES, ROUTES } from "@/lib/routes";

const matches = (pathname: string, list: string[]) =>
  list.some((route) => pathname === route || pathname.startsWith(`${route}/`));

// Runs before a page is rendered. It only decides where the visitor may go;
// the backend still checks the token on every real request.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("auth_token")?.value;

  let user: { role?: string; onboardingCompleted?: boolean } | null = null;
  try {
    const raw = request.cookies.get("user_data")?.value;
    user = raw ? JSON.parse(raw) : null;
  } catch {
    user = null;
  }
  const loggedIn = !!token && !!user;
  const redirect = (path: string) => NextResponse.redirect(new URL(path, request.url));

  // visitors: only the personal pages need an account
  if (!loggedIn) {
    if (matches(pathname, PROTECTED_ROUTES) || matches(pathname, ADMIN_ROUTES)) {
      // remember the page they wanted, so login can bring them back to it
      return redirect(loginPath(pathname + request.nextUrl.search));
    }
    return NextResponse.next();
  }

  // logged in: no point in seeing login/register or the landing page again
  if (matches(pathname, PUBLIC_ONLY_ROUTES) || pathname === ROUTES.home) {
    return redirect(user!.onboardingCompleted ? ROUTES.discover : ROUTES.genres);
  }

  // new users pick their genres once, then never see that page again
  if (!user!.onboardingCompleted && matches(pathname, PROTECTED_ROUTES) && pathname !== ROUTES.genres) {
    // the page they wanted travels along, so they land there after picking genres
    const back = safeNext(pathname + request.nextUrl.search);
    return redirect(back ? `${ROUTES.genres}?next=${encodeURIComponent(back)}` : ROUTES.genres);
  }
  if (user!.onboardingCompleted && pathname === ROUTES.genres) {
    return redirect(ROUTES.discover);
  }

  if (matches(pathname, ADMIN_ROUTES) && user!.role !== "admin") {
    return redirect(ROUTES.unauthorized);
  }

  return NextResponse.next();
}

export const config = {
  // everything except Next internals, API calls and files with an extension (images, fonts, favicon)
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
