import { z } from "zod";
import { GENRES, LANGUAGES } from "@/lib/constants";
import type { Movie, MovieInput } from "@/types/movie";

// Same rules as the backend (movie.type.ts). Numbers are typed into text boxes, so they are text here
// and become numbers in toMovieInput().
const maxYear = new Date().getFullYear() + 3;

// Pulls the 11 character video id out of a YouTube link (or accepts the id itself). null = not a YouTube link.
export function youtubeId(value: string): string | null {
  const text = value.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(text)) return text;
  try {
    const url = new URL(text);
    const host = url.hostname.replace(/^www\.|^m\./, "");
    let id: string | null = null;
    if (host === "youtu.be") id = url.pathname.split("/")[1] ?? null;
    else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const [, first, second] = url.pathname.split("/");
      id = first === "watch" ? url.searchParams.get("v") : ["embed", "shorts", "v"].includes(first) ? (second ?? null) : null;
    }
    return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

// The form has one box with one award per line; the backend wants a list of up to 5 short lines.
export const accoladeLines = (text: string): string[] =>
  text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

// The landing page can only draw pictures that come from TMDB (see images.remotePatterns in next.config.ts).
const TMDB_IMAGE = /^https:\/\/image\.tmdb\.org\/t\/p\/\S+$/;

export const filmSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  titleNepali: z.string().trim(),
  year: z
    .string()
    .trim()
    .regex(/^\d{4}$/, "Enter a 4 digit year")
    .refine((v) => Number(v) >= 1900 && Number(v) <= maxYear, `Year must be between 1900 and ${maxYear}`),
  language: z.enum(LANGUAGES, "Pick a language"),
  runtimeMinutes: z.string().trim().refine((v) => v === "" || (/^\d+$/.test(v) && Number(v) > 0 && Number(v) < 1000), "Enter the minutes as a whole number"),
  director: z.string().trim().min(1, "Director is required"),
  genres: z.array(z.enum(GENRES)).min(1, "Pick at least one genre").max(5, "At most 5 genres"),
  cast: z.array(z.string()).max(15, "At most 15 cast members"),
  tags: z.array(z.string()).max(12, "At most 12 tags"),
  synopsis: z.string().trim().min(1, "Synopsis is required"),
  accolades: z
    .string()
    .refine((v) => accoladeLines(v).length <= 5, "At most 5 lines")
    .refine((v) => accoladeLines(v).every((line) => line.length <= 120), "Keep each line under 120 characters"),
  backdropUrl: z.string().trim().refine((v) => v === "" || TMDB_IMAGE.test(v), "Use a TMDB image link (it starts with https://image.tmdb.org/t/p/)"),
  trailer: z.string().trim().refine((v) => v === "" || youtubeId(v) !== null, "Paste a YouTube link or the 11 character video id"),
  featured: z.boolean(),
});
export type FilmFormData = z.infer<typeof filmSchema>;

export const emptyFilm: FilmFormData = {
  title: "",
  titleNepali: "",
  year: "",
  language: "Nepali",
  runtimeMinutes: "",
  director: "",
  genres: [],
  cast: [],
  tags: [],
  synopsis: "",
  accolades: "",
  backdropUrl: "",
  trailer: "",
  featured: false,
};

export function filmToForm(movie: Movie): FilmFormData {
  return {
    title: movie.title,
    titleNepali: movie.titleNepali ?? "",
    year: String(movie.year),
    language: movie.language,
    runtimeMinutes: movie.runtimeMinutes ? String(movie.runtimeMinutes) : "",
    director: movie.director,
    genres: movie.genres,
    cast: movie.cast,
    tags: movie.tags,
    synopsis: movie.synopsis,
    accolades: (movie.accolades ?? []).join("\n"),
    backdropUrl: movie.backdropUrl ?? "",
    trailer: movie.trailerKey ?? "",
    featured: movie.featured ?? false,
  };
}

// For a new film empty optional fields are left out. For an edit they are sent empty, which removes them
// (a runtime cannot be removed, only changed).
export function toMovieInput(data: FilmFormData, mode: "create" | "edit"): MovieInput {
  const optional = (value: string) => (value ? value : mode === "edit" ? "" : undefined);
  return {
    title: data.title,
    titleNepali: optional(data.titleNepali),
    year: Number(data.year),
    genres: data.genres,
    language: data.language,
    director: data.director,
    cast: data.cast,
    runtimeMinutes: data.runtimeMinutes ? Number(data.runtimeMinutes) : undefined,
    synopsis: data.synopsis,
    tags: data.tags,
    accolades: accoladeLines(data.accolades),
    backdropUrl: optional(data.backdropUrl),
    trailerKey: optional(data.trailer ? (youtubeId(data.trailer) ?? "") : ""),
    featured: data.featured,
  };
}
