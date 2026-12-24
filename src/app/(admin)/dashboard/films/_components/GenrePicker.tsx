"use client";

import { GENRES, type Genre } from "@/lib/constants";
import { GENRE_COLOR } from "@/lib/genre-style";

const MAX_GENRES = 5;

// All genres as pills. Up to 5 can be chosen.
export default function GenrePicker({ value, onChange }: { value: Genre[]; onChange: (genres: Genre[]) => void }) {
  const toggle = (genre: Genre) => {
    if (value.includes(genre)) onChange(value.filter((g) => g !== genre));
    else if (value.length < MAX_GENRES) onChange([...value, genre]);
  };

  return (
    <div role="group" aria-label="Genres" className="flex flex-wrap gap-2">
      {GENRES.map((genre) => {
        const selected = value.includes(genre);
        const locked = !selected && value.length >= MAX_GENRES;
        const color = GENRE_COLOR[genre];
        return (
          <button
            key={genre}
            type="button"
            aria-pressed={selected}
            disabled={locked}
            onClick={() => toggle(genre)}
            style={selected ? { borderColor: color, backgroundColor: `${color}26`, color } : undefined}
            className="h-10 rounded-full border border-border px-4 text-sm transition-colors hover:border-white/30 disabled:opacity-40"
          >
            {genre}
          </button>
        );
      })}
    </div>
  );
}
