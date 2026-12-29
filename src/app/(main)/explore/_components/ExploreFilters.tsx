"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { GENRES, LANGUAGES } from "@/lib/constants";
import { SORTS } from "@/lib/explore";
import { cn } from "@/lib/utils";

interface ExploreFiltersProps {
  years: number[];
  // names for the mood and person chips
  moodLabel?: string;
  person?: string;
}

const control =
  "h-11 w-full appearance-none rounded-full border border-border bg-card pr-10 pl-4 text-sm text-foreground transition-colors outline-none hover:border-white/25 focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40";

function SelectField({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className={control}>
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground" />
    </label>
  );
}

// Search box and filters. Every change goes into the page address and the server loads the new list.
export default function ExploreFilters({ years, moodLabel, person }: ExploreFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [panelOpen, setPanelOpen] = useState(false); // phones only: the filters hide behind a button
  const urlSearch = searchParams.get("search") ?? "";
  const [text, setText] = useState(urlSearch);
  const [focused, setFocused] = useState(false);
  const [seenUrlSearch, setSeenUrlSearch] = useState(urlSearch);

  // the address changed from somewhere else (back button, "Clear all"): show it in the box.
  // While the person is typing the box is left alone.
  if (urlSearch !== seenUrlSearch) {
    setSeenUrlSearch(urlSearch);
    if (!focused) setText(urlSearch);
  }

  const genre = searchParams.get("genre") ?? "";
  const year = searchParams.get("year") ?? "";
  const language = searchParams.get("language") ?? "";
  const sort = searchParams.get("sort") ?? "newest";
  const mood = searchParams.get("mood") ?? "";
  const acclaimed = searchParams.get("acclaimed") === "1";

  const go = (changes: Record<string, string | null>, replace = false) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    next.delete("page"); // a new filter starts on page 1
    const query = next.toString();
    const url = query ? `${pathname}?${query}` : pathname;
    if (replace) router.replace(url);
    else router.push(url);
  };

  // search while typing, a moment after the last key
  useEffect(() => {
    if (text.trim() === urlSearch) return;
    const timer = setTimeout(() => go({ search: text.trim() || null }, true), 400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const chips: { key: string; label: string; clear: string }[] = [
    ...(genre ? [{ key: "genre", label: genre, clear: "genre" }] : []),
    ...(year ? [{ key: "year", label: year, clear: "year" }] : []),
    ...(language ? [{ key: "language", label: language, clear: "language" }] : []),
    ...(mood && moodLabel ? [{ key: "mood", label: moodLabel, clear: "mood" }] : []),
    ...(person ? [{ key: "person", label: person, clear: "person" }] : []),
    ...(acclaimed ? [{ key: "acclaimed", label: "Critically acclaimed", clear: "acclaimed" }] : []),
  ];
  const activeCount = chips.length + (urlSearch ? 1 : 0);

  const clearAll = () => {
    setText("");
    router.push(pathname);
  };

  return (
    <div>
      <div className="flex gap-3">
        <label className="relative block flex-1">
          <span className="sr-only">Search films by title</span>
          <Search aria-hidden className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={text}
            onChange={(event) => setText(event.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search by title"
            className={cn(control, "pr-4 pl-11")}
          />
        </label>
        <button
          type="button"
          aria-expanded={panelOpen}
          aria-controls="explore-filters"
          onClick={() => setPanelOpen((open) => !open)}
          className="flex h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium sm:hidden"
        >
          <SlidersHorizontal className="size-4" aria-hidden /> Filters
        </button>
      </div>

      <div id="explore-filters" className={cn("mt-3 grid-cols-2 gap-3 sm:grid sm:grid-cols-4", panelOpen ? "grid" : "hidden")}>
        <SelectField label="Genre" value={genre} onChange={(value) => go({ genre: value || null })}>
          <option value="">All genres</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </SelectField>
        <SelectField label="Year" value={year} onChange={(value) => go({ year: value || null })}>
          <option value="">Any year</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </SelectField>
        <SelectField label="Language" value={language} onChange={(value) => go({ language: value || null })}>
          <option value="">Any language</option>
          {LANGUAGES.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </SelectField>
        <SelectField label="Sort by" value={sort} onChange={(value) => go({ sort: value === "newest" ? null : value })}>
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </SelectField>
      </div>

      {activeCount > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Active filters">
          {chips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => go({ [chip.clear]: null })}
              aria-label={`Remove filter ${chip.label}`}
              className="flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 py-1.5 pr-2.5 pl-3.5 text-sm text-gold transition-colors hover:bg-gold/20"
            >
              {chip.label} <X className="size-3.5" aria-hidden />
            </button>
          ))}
          <button type="button" onClick={clearAll} className="px-2 py-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
