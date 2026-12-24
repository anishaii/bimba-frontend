"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, Plus, X } from "lucide-react";
import { toast } from "sonner";
import FilmSearch from "@/components/FilmSearch";
import PosterImage from "@/components/PosterImage";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { handleSetFavourites } from "@/lib/actions/profile-action";
import { ROUTES } from "@/lib/routes";
import type { Movie } from "@/types/movie";

const MAX_FAVOURITES = 4; // the backend allows the same number (configs/profile.ts)

// Four poster slots, like Letterboxd. Pick a film with the search box, remove it with the cross.
// Every change is saved straight away.
export default function FavouriteFilms({ initial }: { initial: Movie[] }) {
  const [films, setFilms] = useState<Movie[]>(initial);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const persist = async (next: Movie[]) => {
    const previous = films;
    setFilms(next);
    setSaving(true);
    try {
      const result = await handleSetFavourites(next.map((m) => m._id));
      if (!result.success || !result.data) {
        setFilms(previous);
        toast.error(result.message);
        return;
      }
      setFilms(result.data);
    } catch {
      setFilms(previous);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const choose = (movie: Movie) => {
    setOpen(false);
    void persist([...films, movie]);
  };

  const remove = (movie: Movie) => void persist(films.filter((m) => m._id !== movie._id));

  const chosen = new Set(films.map((m) => m._id));
  const slots = Array.from({ length: MAX_FAVOURITES }, (_, i) => films[i] ?? null);

  return (
    <section aria-labelledby="favourites-title" className="mt-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 id="favourites-title" className="text-2xl sm:text-3xl">
            Favourite films
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Up to {MAX_FAVOURITES} films you want people to know you by. This is separate from the films you like.
          </p>
        </div>
        {saving && <Loader2 className="size-5 shrink-0 animate-spin text-muted-foreground" aria-label="Saving" />}
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:max-w-3xl">
        {slots.map((movie, i) => (
          <li key={movie?._id ?? `empty-${i}`}>
            {movie ? (
              <div className="group relative">
                <Link href={ROUTES.movie(movie._id)} className="block focus-visible:outline-none">
                  <div className="relative aspect-2/3 overflow-hidden rounded-xl border border-border bg-card group-focus-within:ring-2 group-focus-within:ring-ring">
                    <PosterImage posterUrl={movie.posterUrl} title={movie.title} sizes="(min-width: 640px) 25vw, 46vw" />
                  </div>
                  <p className="mt-2 truncate text-sm font-medium">{movie.title}</p>
                  <p className="text-xs text-muted-foreground">{movie.year}</p>
                </Link>
                <button
                  type="button"
                  onClick={() => remove(movie)}
                  disabled={saving}
                  aria-label={`Remove ${movie.title} from your favourites`}
                  className="absolute top-2 right-2 flex size-10 items-center justify-center rounded-full bg-black/70 text-ivory backdrop-blur transition-colors hover:bg-black focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-50"
                >
                  <X className="size-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setOpen(true)}
                disabled={saving}
                aria-label="Add a favourite film"
                className="flex aspect-2/3 w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-50"
              >
                <Plus className="size-7" />
                <span className="text-sm">Add a film</span>
              </button>
            )}
          </li>
        ))}
      </ul>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg p-5">
          <DialogTitle className="text-xl">Choose a favourite film</DialogTitle>
          <DialogDescription className="mt-1 mb-4 text-sm text-muted-foreground">
            Search by title, in English letters or Devanagari.
          </DialogDescription>
          <FilmSearch onPick={choose} exclude={chosen} />
        </DialogContent>
      </Dialog>
    </section>
  );
}
