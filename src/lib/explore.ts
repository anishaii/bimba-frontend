import { GENRES, LANGUAGES, MOODS, type Genre, type Language } from "./constants";
import { hasAccolades } from "./discovery";
import type { Movie, MovieSort } from "@/types/movie";

export const EXPLORE_PAGE_SIZE = 24;
export const SORTS: { value: MovieSort; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A to Z" },
];

export type MoodSlug = (typeof MOODS)[number]["slug"];

// Everything the Explore page can be filtered by. It lives in the page address, so a search can be shared.
export interface ExploreParams {
  search?: string;
  genre?: Genre;
  year?: number;
  language?: Language;
  sort: MovieSort;
  page: number;
  mood?: MoodSlug;
  person?: string;
  // 1 = only films that have awards lines ("Critically acclaimed")
  acclaimed?: 1;
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

// Reads the address and keeps only values that make sense, so a made-up link never breaks the page.
export function parseExploreParams(raw: Record<string, string | string[] | undefined>): ExploreParams {
  const search = first(raw.search)?.trim();
  const genre = first(raw.genre);
  const language = first(raw.language);
  const year = Number(first(raw.year));
  const sort = first(raw.sort);
  const page = Number(first(raw.page));
  const mood = first(raw.mood);
  const person = first(raw.person)?.trim();
  const acclaimed = first(raw.acclaimed);

  return {
    search: search || undefined,
    genre: GENRES.find((g) => g === genre),
    year: Number.isInteger(year) && year > 1900 && year < 2200 ? year : undefined,
    language: LANGUAGES.find((l) => l === language),
    sort: SORTS.find((s) => s.value === sort)?.value ?? "newest",
    page: Number.isInteger(page) && page > 0 ? page : 1,
    mood: MOODS.find((m) => m.slug === mood)?.slug,
    person: person || undefined,
    acclaimed: acclaimed === "1" ? 1 : undefined,
  };
}

// "B.S. Thapa, Dayahang Rai" -> ["B.S. Thapa", "Dayahang Rai"]
export function splitPeople(director: string): string[] {
  return director
    .split(/,|&|\band\b/i)
    .map((name) => name.trim())
    .filter(Boolean);
}

// Moods, people and "acclaimed" are not filters the backend knows, so those searches run over the whole list here.
// (Bimba has a few hundred films, so this is cheap.)
export function needsWholeList(params: ExploreParams): boolean {
  return !!params.mood || !!params.person || !!params.acclaimed;
}

export function filterMovies(movies: Movie[], params: ExploreParams): Movie[] {
  const search = params.search?.toLowerCase();
  const person = params.person?.toLowerCase();
  const moodGenres: readonly string[] | undefined = MOODS.find((m) => m.slug === params.mood)?.genres;

  const result = movies.filter((movie) => {
    if (search && !movie.title.toLowerCase().includes(search) && !movie.titleNepali?.toLowerCase().includes(search)) return false;
    if (params.genre && !movie.genres.includes(params.genre)) return false;
    if (params.year && movie.year !== params.year) return false;
    if (params.language && movie.language !== params.language) return false;
    if (moodGenres && !movie.genres.some((g) => moodGenres.includes(g))) return false;
    if (params.acclaimed && !hasAccolades(movie)) return false;
    if (person) {
      const directors = splitPeople(movie.director).map((name) => name.toLowerCase());
      if (!directors.includes(person) && !movie.cast.some((name) => name.toLowerCase() === person)) return false;
    }
    return true;
  });

  // same order as the backend uses
  return result.sort((a, b) => {
    if (params.sort === "title") return a.title.localeCompare(b.title);
    const byYear = params.sort === "oldest" ? a.year - b.year : b.year - a.year;
    return byYear || a.title.localeCompare(b.title);
  });
}

// The address of the Explore page for some filters (used by the page links).
export function exploreHref(params: Partial<Record<keyof ExploreParams, string | number | undefined>>): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "" && !(key === "sort" && value === "newest") && !(key === "page" && value === 1)) {
      query.set(key, String(value));
    }
  }
  const text = query.toString();
  return text ? `/explore?${text}` : "/explore";
}
