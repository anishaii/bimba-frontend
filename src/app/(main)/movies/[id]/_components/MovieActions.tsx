"use client";

import { useState } from "react";
import { Bookmark, Check, Heart, Play, Plus } from "lucide-react";
import StarRating from "@/components/StarRating";
import TrailerDialog from "@/components/landing/TrailerDialog";
import { useLog } from "@/components/log/LogProvider";
import { Button } from "@/components/ui/button";
import { useInteraction } from "@/lib/hooks/use-interaction";
import { cn } from "@/lib/utils";
import type { Movie } from "@/types/movie";

// Trailer, Log, watchlist, heart and the person's own star rating.
export default function MovieActions({ movie }: { movie: Movie }) {
  const { state, saving, toggleLiked, toggleWatchlist, setRating } = useInteraction(movie);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const { openLog } = useLog();

  return (
    <div className="mt-6 flex flex-col gap-5">
      <div className="flex flex-wrap gap-3">
        {movie.trailerKey && (
          <Button size="lg" onClick={() => setTrailerOpen(true)}>
            <Play /> Watch trailer
          </Button>
        )}
        <Button
          size="lg"
          variant="outline"
          onClick={() => openLog({ ...movie, userState: state })}
          className={cn(state.watched && "border-gold/60 text-gold hover:text-gold")}
        >
          {state.watched ? <Check /> : <Plus />}
          {state.watched ? "Logged" : "Log"}
        </Button>
        <Button size="lg" variant="outline" onClick={toggleWatchlist} aria-pressed={state.inWatchlist}>
          <Bookmark className={cn(state.inWatchlist && "fill-gold text-gold")} />
          {state.inWatchlist ? "In your watchlist" : "Add to watchlist"}
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={toggleLiked}
          aria-pressed={state.liked}
          aria-label={state.liked ? "Unlike this film" : "Like this film"}
        >
          <Heart className={cn(state.liked && "fill-destructive text-destructive")} />
          {state.liked ? "Liked" : "Like"}
        </Button>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-gold uppercase">Your rating</p>
        <StarRating value={state.rating} onChange={setRating} disabled={saving} />
      </div>

      <TrailerDialog movie={trailerOpen ? movie : null} onClose={() => setTrailerOpen(false)} />
    </div>
  );
}
