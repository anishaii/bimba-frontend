"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Search } from "lucide-react";
import { toast } from "sonner";
import PosterImage from "@/components/PosterImage";
import { Input } from "@/components/ui/input";
import { handleSearchMovies } from "@/lib/actions/profile-action";
import type { Movie } from "@/types/movie";

interface FilmSearchProps {
  onPick: (movie: Movie) => void;
  // films that cannot be picked (for example the ones already in your favourites)
  exclude?: ReadonlySet<string>;
  placeholder?: string;
}

// Title search box with a list of matches (Roman or Devanagari title).
// Used by the favourite films picker and the Log window.
export default function FilmSearch({ onPick, exclude, placeholder = "Start typing a title" }: FilmSearchProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Movie[]>([]);
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latest = useRef(0); // ignores an answer that arrives after a newer search

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const onChange = (value: string) => {
    setQuery(value);
    if (timer.current) clearTimeout(timer.current);
    latest.current += 1;
    if (value.trim().length < 2) {
      setResults([]);
      setSearched(false);
      setSearching(false);
      return;
    }
    const mine = latest.current;
    timer.current = setTimeout(async () => {
      setSearching(true);
      const result = await handleSearchMovies(value);
      if (mine !== latest.current) return;
      setResults(result.data ?? []);
      setSearched(true);
      setSearching(false);
      if (!result.success) toast.error(result.message);
    }, 300);
  };

  const visible = results.filter((m) => !exclude?.has(m._id));

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <Input
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Search films"
          autoFocus
          className="pl-10"
        />
      </div>

      <div className="mt-3 max-h-[50vh] min-h-24 overflow-y-auto" aria-live="polite">
        {searching ? (
          <p className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" /> Searching
          </p>
        ) : query.trim().length < 2 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">Type at least 2 letters.</p>
        ) : searched && visible.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {results.length > 0 ? "You already picked that one." : "No films match that title."}
          </p>
        ) : (
          <ul className="flex flex-col gap-1">
            {visible.map((movie) => (
              <li key={movie._id}>
                <button
                  type="button"
                  onClick={() => onPick(movie)}
                  className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <span className="relative block aspect-2/3 w-10 shrink-0 overflow-hidden rounded-md bg-secondary">
                    <PosterImage posterUrl={movie.posterUrl} title={movie.title} sizes="40px" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{movie.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {movie.year} · {movie.genres.slice(0, 2).join(", ")}
                    </span>
                  </span>
                  {movie.userState?.watched && (
                    <span className="shrink-0 rounded-full bg-gold/15 px-2 py-0.5 text-xs text-gold">Logged</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
