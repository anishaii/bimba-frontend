// One place that decides who can open which page. proxy.ts reads these lists.
// Public: anyone. Protected: login needed. Admin: login + role "admin".
export const PUBLIC_ONLY_ROUTES = ["/login", "/register"]; // logged-in users are sent to /discover
export const PROTECTED_ROUTES = ["/discover", "/library", "/profile", "/genres", "/explore", "/mood"];
export const ADMIN_ROUTES = ["/dashboard"];
// Public pages (no entry needed): "/", "/about", "/collections", "/movies/[id]"

export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  genres: "/genres",
  discover: "/discover",
  explore: "/explore",
  mood: (slug: string) => `/mood/${slug}`,
  collections: "/collections",
  library: "/library",
  about: "/about",
  profile: "/profile",
  movie: (id: string) => `/movies/${id}`,
  dashboard: "/dashboard",
  adminFilms: "/dashboard/films",
  adminUsers: "/dashboard/users",
  adminNewFilm: "/dashboard/films/new",
  adminFilm: (id: string) => `/dashboard/films/${id}`,
  unauthorized: "/unauthorized",
} as const;
