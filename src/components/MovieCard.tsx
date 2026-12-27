"use client";

import Link from "next/link";
import { Award, Bookmark, Heart, Star } from "lucide-react";
import PosterImage from "@/components/PosterImage";
import { useInteraction } from "@/lib/hooks/use-interaction";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Movie } from "@/types/movie";

interface MovieCardProps {
  movie: Movie;
  priority?: boolean;
  // why this film was recommended (shown under the title)
  reason?: string;
  // show the person's own star rating under the title (the Rated list)
  showRating?: boolean;
}

// The poster opens the film page. The heart and the bookmark save straight away (see useInteraction).
export default function MovieCard({ movie, priority, reason, showRating }: MovieCardProps) {
  const { state, toggleLiked, toggleWatchlist } = useInteraction(movie);

  const hasAccolades = (movie.accolades?.length ?? 0) > 0;

  const iconButton =
    "flex size-10 items-center justify-center rounded-full bg-background/85 text-foreground transition-colors hover:bg-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

  return (
    <article className="group relative">
      <Link href={ROUTES.movie(movie._id)} className="block rounded-xl">
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-border bg-card transition-colors group-hover:border-gold/60">
          <PosterImage posterUrl={movie.posterUrl} title={movie.title} priority={priority} />
          {/* only films with at least one awards line get the badge */}
          {hasAccolades && (
            <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-background/85 px-2.5 py-1 text-xs font-medium text-gold">
              <Award className="size-3.5" aria-hidden /> Acclaimed
            </span>
          )}
        </div>
        <h3 className="mt-3 line-clamp-1 font-heading text-lg">{movie.title}</h3>
        <p className="text-sm text-muted-foreground">
          {movie.year} · {movie.genres[0]}
        </p>
      </Link>
      {showRating && state.rating !== null && (
        <p className="mt-1 flex items-center gap-1 text-sm text-gold" aria-label={`You rated this ${state.rating} out of 5`}>
          <Star className="size-3.5 fill-gold" aria-hidden /> {state.rating}
        </p>
      )}
      {reason && <p className="mt-1 line-clamp-2 text-xs leading-snug text-gold/90">{reason}</p>}

      {/* buttons sit beside the link (not inside it) so a click never opens the film page */}
      <div className="absolute top-2 right-2 flex gap-2">
        <button
          type="button"
          aria-label={state.liked ? `Unlike ${movie.title}` : `Like ${movie.title}`}
          aria-pressed={state.liked}
          onClick={toggleLiked}
          className={iconButton}
        >
          <Heart className={cn("size-4", state.liked && "fill-destructive text-destructive")} />
        </button>
        <button
          type="button"
          aria-label={state.inWatchlist ? `Remove ${movie.title} from watchlist` : `Save ${movie.title} to watchlist`}
          aria-pressed={state.inWatchlist}
          onClick={toggleWatchlist}
          className={iconButton}
        >
          <Bookmark className={cn("size-4", state.inWatchlist && "fill-gold text-gold")} />
        </button>
      </div>
    </article>
  );
}
