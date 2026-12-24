"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { handleSetInteraction } from "@/lib/actions/interaction-action";
import { useAuth } from "@/lib/context/AuthContext";
import { promptLogin } from "@/lib/login-prompt";
import { EMPTY_STATE, type InteractionPatch, type UserState } from "@/types/interaction";
import type { Movie } from "@/types/movie";

// What a change will look like before the server answers (the server's answer replaces it).
function applyPatch(state: UserState, patch: InteractionPatch): UserState {
  const next = { ...state };
  if (patch.inWatchlist !== undefined) next.inWatchlist = patch.inWatchlist;
  if (patch.liked !== undefined) next.liked = patch.liked;
  if (patch.rating !== undefined) next.rating = patch.rating;
  if (patch.watched !== undefined) next.watched = patch.watched;
  if (typeof patch.rating === "number") next.watched = true; // rating a film logs it
  return next;
}

// The heart, the bookmark and the stars of one film, used by the movie card and the film page.
// A change shows at once and goes back (with an error message) if the server says no.
// Visitors are asked to log in instead.
export function useInteraction(movie: Pick<Movie, "_id" | "userState">) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  // what the person changed here, remembered together with the state it started from.
  // When the page reloads its data (for example after logging a film in the Log window),
  // the film arrives with a new state and this local copy is dropped.
  const [changed, setChanged] = useState<{ from: UserState | undefined; state: UserState } | null>(null);
  const [saving, setSaving] = useState(false);
  const state = changed && changed.from === movie.userState ? changed.state : (movie.userState ?? EMPTY_STATE);

  // returns true when the change was saved
  const save = async (patch: InteractionPatch): Promise<boolean> => {
    if (!isAuthenticated) {
      promptLogin(router);
      return false;
    }
    if (saving) return false;
    const before = state;
    const from = movie.userState;
    setChanged({ from, state: applyPatch(before, patch) });
    setSaving(true);
    try {
      const result = await handleSetInteraction(movie._id, patch);
      if (!result.success || !result.data) {
        setChanged({ from, state: before });
        toast.error(result.message);
        return false;
      }
      setChanged({ from, state: result.data });
      return true;
    } catch {
      setChanged({ from, state: before });
      toast.error("Something went wrong. Please try again.");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const toggleLiked = () => save({ liked: !state.liked });

  const toggleWatchlist = async () => {
    const value = !state.inWatchlist;
    if (await save({ inWatchlist: value })) {
      toast.success(value ? "Saved to your watchlist" : "Removed from your watchlist");
    }
  };

  // null removes the rating
  const setRating = (rating: number | null) => save({ rating });

  return { state, saving, toggleLiked, toggleWatchlist, setRating };
}
