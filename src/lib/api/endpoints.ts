// Every backend path in one place (see bimba-backend/src/routes).
export const API = {
  HEALTH: "/api/health",
  AUTH: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
    WHOAMI: "/api/auth/whoami",
    ONBOARDING: "/api/auth/onboarding",
    UPDATE: "/api/auth/update",
    CHANGE_PASSWORD: "/api/auth/change-password",
    AVATAR: "/api/auth/avatar", // PUT multipart (field "avatar", max 2 MB), DELETE removes it
    FAVOURITES: "/api/auth/favourites", // GET, and PUT { movieIds } (up to 4, in display order)
  },
  MOVIE: {
    GENRES: "/api/movie/genres",
    LIST: "/api/movie",
    BY_ID: (id: string) => `/api/movie/${id}`,
  },
  INTERACTION: {
    MINE: "/api/interaction/mine", // ?type=watchlist|watched|liked|rated
    BY_MOVIE: (movieId: string) => `/api/interaction/movie/${movieId}`,
    SET: (movieId: string) => `/api/interaction/${movieId}`, // PUT { inWatchlist?, liked?, rating? }
  },
  RECOMMENDATION: {
    SIMILAR: (movieId: string) => `/api/recommendation/similar/${movieId}`, // ?limit=
    FOR_ME: "/api/recommendation/for-me", // ?limit=
  },
  ADMIN: {
    MOVIE: {
      CREATE: "/api/admin/movie/create",
      UPDATE: (id: string) => `/api/admin/movie/update/${id}`,
      DELETE: (id: string) => `/api/admin/movie/delete/${id}`,
      POSTER: (id: string) => `/api/admin/movie/${id}/poster`, // multipart, field "poster"
    },
    STATS: "/api/admin/stats", // GET, counts for the Overview page (admins are not counted)
    USER: {
      LIST: "/api/admin/user", // ?search=&page=&limit=
      DELETE: (id: string) => `/api/admin/user/delete/${id}`,
    },
  },
} as const;
