"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { handleSetInteraction } from "@/lib/actions/interaction-action";
import { useAuth } from "@/lib/context/AuthContext";
import { loginPath } from "@/lib/redirect";
import { EMPTY_STATE, type InteractionPatch, type UserState } from "@/types/interaction";
import type { Movie } from "@/types/movie";

// The heart, the bookmark and the stars of one film, used by the movie card and the film page.
// A change shows at once and goes back (with an error message) if the server says no.
// Visitors are asked to log in instead.
export function useInteraction(movie: Pick<Movie, "_id" | "userState">) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  // what the person changed here; until then the state that came with the film is used
  const [changed, setChanged] = useState<UserState | null>(null);
  const [saving, setSaving] = useState(false);
  const state = changed ?? movie.userState ?? EMPTY_STATE;

  const requireLogin = () =>
    toast("Log in to save films", {
      action: {
        label: "Log in",
        // after login the visitor comes back to the page they were on
        onClick: () => {
          const here = window.location.pathname + window.location.search;
          router.push(here === "/" ? loginPath() : loginPath(here));
        },
      },
    });

  // returns true when the change was saved
  const save = async (patch: InteractionPatch): Promise<boolean> => {
    if (!isAuthenticated) {
      requireLogin();
      return false;
    }
    if (saving) return false;
    const before = state;
    setChanged({ ...before, ...patch });
    setSaving(true);
    try {
      const result = await handleSetInteraction(movie._id, patch);
      if (!result.success || !result.data) {
        setChanged(before);
        toast.error(result.message);
        return false;
      }
      setChanged(result.data);
      return true;
    } catch {
      setChanged(before);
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
