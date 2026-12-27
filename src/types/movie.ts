import type { Genre, Language } from "@/lib/constants";
import type { UserState } from "./interaction";

export interface Movie {
  _id: string;
  // Roman letters. Shown everywhere.
  title: string;
  // Devanagari. Shown on the detail page only.
  titleNepali?: string;
  year: number;
  genres: Genre[];
  language: Language;
  director: string;
  cast: string[];
  runtimeMinutes?: number;
  synopsis: string;
  tags: string[];
  // Awards and recognition, one short line each (up to 5). Missing on films saved before the field existed.
  accolades?: string[];
  source: "tmdb" | "manual";
  tmdbId?: number;
  // TMDB link (https://...) or an uploaded file ("/uploads/posters/...")
  posterUrl?: string;
  // Wide TMDB picture (1280px) used by the landing page hero
  backdropUrl?: string;
  // YouTube video id of the trailer (just the id, not a link)
  trailerKey?: string;
  // true for the films the admin chose for the landing page hero
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
  // only present when the request had a valid token
  userState?: UserState;
}

export type MovieSort = "newest" | "oldest" | "title";

export interface MovieQuery {
  page?: number;
  limit?: number; // max 50
  search?: string; // matches the Roman and the Devanagari title
  genre?: Genre;
  year?: number;
  language?: Language;
  sort?: MovieSort;
  featured?: true; // only the films chosen for the landing page hero
}

// What the admin form sends (bimba-backend CreateMovieDTO / UpdateMovieDTO).
// On update, an empty titleNepali, backdropUrl or trailerKey means "remove it".
export interface MovieInput {
  title: string;
  titleNepali?: string;
  year: number;
  genres: Genre[];
  language: Language;
  director: string;
  cast: string[];
  runtimeMinutes?: number;
  synopsis: string;
  tags: string[];
  accolades: string[];
  backdropUrl?: string;
  trailerKey?: string;
  featured: boolean;
}
