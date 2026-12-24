"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, Search } from "lucide-react";
import { GENRES, LANGUAGES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const control =
  "h-11 w-full appearance-none rounded-full border border-border bg-card pr-10 pl-4 text-sm text-foreground transition-colors outline-none hover:border-white/25 focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40";

function SelectField({ label, value, onChange, children }: { label: string; value: string; onChange: (value: string) => void; children: React.ReactNode }) {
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

// Search and filters for the films table. Every change goes into the page address and the server loads the new list.
export default function FilmFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlSearch = searchParams.get("search") ?? "";
  const [text, setText] = useState(urlSearch);

  const genre = searchParams.get("genre") ?? "";
  const language = searchParams.get("language") ?? "";
  const sort = searchParams.get("sort") ?? "title";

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

  const filtered = !!(urlSearch || genre || language || searchParams.get("sort"));

  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto_auto]">
      <label className="relative block">
        <span className="sr-only">Search films by title</span>
        <Search aria-hidden className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
        <input type="search" value={text} onChange={(event) => setText(event.target.value)} placeholder="Search by title" className={cn(control, "pr-4 pl-11")} />
      </label>
      <SelectField label="Genre" value={genre} onChange={(value) => go({ genre: value || null })}>
        <option value="">All genres</option>
        {GENRES.map((g) => (
          <option key={g} value={g}>
            {g}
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
      <SelectField label="Sort by" value={sort} onChange={(value) => go({ sort: value === "title" ? null : value })}>
        <option value="title">Title A to Z</option>
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
      </SelectField>
      {filtered && (
        <button
          type="button"
          onClick={() => {
            setText("");
            router.push(pathname);
          }}
          className="justify-self-start px-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline sm:col-span-4"
        >
          Clear all
        </button>
      )}
    </div>
  );
}
