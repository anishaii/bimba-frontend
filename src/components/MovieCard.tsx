"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, Heart } from "lucide-react";
import { toast } from "sonner";
import PosterImage from "@/components/PosterImage";
import { useAuth } from "@/lib/context/AuthContext";
import { loginPath } from "@/lib/redirect";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Movie } from "@/types/movie";

// Heart and bookmark need an account. For visitors they ask to log in.
// (Saving for logged-in users is wired up in the rating/heart/watchlist step.)
export default function MovieCard({ movie, priority }: { movie: Movie; priority?: boolean }) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const state = movie.userState;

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

  const iconButton =
    "flex size-10 items-center justify-center rounded-full bg-background/85 text-foreground transition-colors hover:bg-background";

  return (
    <article className="group relative">
      <Link href={ROUTES.movie(movie._id)} className="block rounded-xl">
        <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-border bg-card transition-colors group-hover:border-primary/70">
          <PosterImage posterUrl={movie.posterUrl} title={movie.title} priority={priority} />
        </div>
        <h3 className="mt-3 line-clamp-1 font-heading text-lg">{movie.title}</h3>
        <p className="text-sm text-muted-foreground">
          {movie.year} · {movie.genres[0]}
        </p>
      </Link>

      {/* buttons sit beside the link (not inside it) so a click never opens the film page */}
      <div className="absolute top-2 right-2 flex gap-2">
        <button
          type="button"
          aria-label={`Like ${movie.title}`}
          onClick={isAuthenticated ? undefined : requireLogin}
          className={iconButton}
        >
          <Heart className={cn("size-4", state?.liked && "fill-destructive text-destructive")} />
        </button>
        <button
          type="button"
          aria-label={`Save ${movie.title} to watchlist`}
          onClick={isAuthenticated ? undefined : requireLogin}
          className={iconButton}
        >
          <Bookmark className={cn("size-4", state?.inWatchlist && "fill-primary text-primary")} />
        </button>
      </div>
    </article>
  );
}
