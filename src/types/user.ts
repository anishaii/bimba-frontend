import type { Genre } from "@/lib/constants";

export interface User {
  _id: string;
  username: string;
  email: string;
  role: "admin" | "user";
  imageUrl?: string;
  preferredGenres: Genre[];
  // false until the user has finished (or skipped) the genre-picking page
  onboardingCompleted: boolean;
  // ids of the (up to 4) films shown on the profile; the films themselves come from /api/auth/favourites
  favouriteMovies?: string[];
  createdAt?: string;
  updatedAt?: string;
}

// register and login both return this
export interface AuthResult {
  user: User;
  token: string;
}

// One row of the admin Users page (GET /api/admin/user)
export interface AdminUser extends User {
  activity: {
    films: number; // every film the user touched in any way
    watched: number; // a rating counts as watched
    rated: number;
    liked: number;
    watchlist: number;
    lastActive: string | null; // null when the user has never touched a film
  };
}
