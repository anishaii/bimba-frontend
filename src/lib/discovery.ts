import type { Movie } from "@/types/movie";

// small stable hash so the same film gets the same number on the same day
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Picks `count` films that stay the same all day and change tomorrow.
export function dailyPick(movies: Movie[], count: number, seed: string, today = new Date()): Movie[] {
  const day = today.toISOString().slice(0, 10);
  return [...movies]
    .sort((a, b) => hash(`${day}:${seed}:${a._id}`) - hash(`${day}:${seed}:${b._id}`))
    .slice(0, count);
}

// Critically acclaimed: films that have at least one awards line (set by the admin).
// The row rotates daily so every acclaimed film gets its turn when there are more than fit in the row.
export const hasAccolades = (movie: Movie): boolean => (movie.accolades?.length ?? 0) > 0;

export function pickAcclaimed(movies: Movie[], count = 6): Movie[] {
  return dailyPick(movies.filter(hasAccolades), count, "acclaimed");
}

// Hidden gems: films from 2000 to 2019 with no Drama tag, rotated daily.
// (Bimba has no vote data yet, so "less obvious" is approximated by genre and era.)
export function pickHiddenGems(movies: Movie[], count = 6): Movie[] {
  const pool = movies.filter((m) => m.year >= 2000 && m.year <= 2019 && !m.genres.includes("Drama"));
  return dailyPick(pool, count, "gems");
}
