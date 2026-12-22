// What the frontend needs to draw the heart, bookmark and stars on a movie card.
export interface UserState {
  inWatchlist: boolean;
  liked: boolean;
  // half-star steps from 0.5 to 5, or null when not rated
  rating: number | null;
}

export const EMPTY_STATE: UserState = { inWatchlist: false, liked: false, rating: null };

// What can be sent to PUT /api/interaction/:movieId (any combination of the three).
export type InteractionPatch = Partial<UserState>;
