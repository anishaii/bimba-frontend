// What the frontend needs to draw the heart, bookmark and stars on a movie card.
export interface UserState {
  inWatchlist: boolean;
  liked: boolean;
  // half-star steps from 0.5 to 5, or null when not rated
  rating: number | null;
  // logged as watched, or rated (a rated film counts as watched)
  watched: boolean;
  // ISO date of the day it was watched, null when not watched
  watchedAt: string | null;
}

export const EMPTY_STATE: UserState = { inWatchlist: false, liked: false, rating: null, watched: false, watchedAt: null };

// What can be sent to PUT /api/interaction/:movieId (any combination).
// watchedAt is a plain day like "2026-12-20" and only goes together with watched: true.
export type InteractionPatch = Partial<Pick<UserState, "inWatchlist" | "liked" | "rating" | "watched">> & {
  watchedAt?: string;
};
