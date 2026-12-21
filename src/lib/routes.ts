// One place that decides who can open which page. proxy.ts reads these lists.
// Public: anyone. Protected: login needed. Admin: login + role "admin".
export const PUBLIC_ONLY_ROUTES = ["/login", "/register"]; // logged-in users are sent to /discover
export const PROTECTED_ROUTES = ["/discover", "/watchlist", "/profile", "/genres"];
export const ADMIN_ROUTES = ["/dashboard"];
// Public pages (no entry needed): "/", "/explore", "/collections", "/movies/[id]"

export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  genres: "/genres",
  discover: "/discover",
  explore: "/explore",
  collections: "/collections",
  watchlist: "/watchlist",
  profile: "/profile",
  movie: (id: string) => `/movies/${id}`,
  dashboard: "/dashboard",
  unauthorized: "/unauthorized",
} as const;
