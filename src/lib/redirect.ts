import { ROUTES } from "./routes";

// "Return to the page you came from" after login.
// The address arrives in the URL (?next=...), so anyone could put anything there.
// Only plain paths on this same site are allowed; everything else is ignored.
export function safeNext(next: string | string[] | null | undefined): string | null {
  const value = Array.isArray(next) ? next[0] : next;
  if (!value || value.length > 500) return null;
  if (!value.startsWith("/")) return null; // no "https://evil.com", no "javascript:"
  if (value.startsWith("//") || value.startsWith("/\\")) return null; // "//evil.com" is a full address
  if (/[\u0000-\u001f\u007f]/.test(value)) return null; // control characters, line breaks
  // never bounce back to the login or register pages
  if ([ROUTES.login, ROUTES.register].some((page) => value === page || value.startsWith(`${page}?`) || value.startsWith(`${page}/`))) {
    return null;
  }
  return value;
}

// /login or /login?next=/films/123
export function loginPath(next?: string | null): string {
  const safe = safeNext(next);
  return safe ? `${ROUTES.login}?next=${encodeURIComponent(safe)}` : ROUTES.login;
}

// Where to go once someone is logged in or registered.
// A user who has not picked genres yet always goes to /genres first (and the return address travels along).
export function afterAuthPath(user: { onboardingCompleted: boolean }, next?: string | null): string {
  const safe = safeNext(next);
  if (!user.onboardingCompleted) {
    return safe ? `${ROUTES.genres}?next=${encodeURIComponent(safe)}` : ROUTES.genres;
  }
  return safe ?? ROUTES.discover;
}
