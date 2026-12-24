"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { handleUpdateProfile } from "@/lib/actions/profile-action";
import { GENRES, ONBOARDING_GENRE_COUNT, type Genre } from "@/lib/constants";
import { useAuth } from "@/lib/context/AuthContext";
import { GENRE_COLOR } from "@/lib/genre-style";
import { cn } from "@/lib/utils";

// The 3 genres Bimba uses for your recommendations. Same rule as the onboarding page: exactly 3.
export default function GenreSettings({ saved }: { saved: Genre[] }) {
  const router = useRouter();
  const { setUser } = useAuth();
  const [baseline, setBaseline] = useState<Genre[]>(saved);
  const [selected, setSelected] = useState<Genre[]>(saved);
  const [saving, setSaving] = useState(false);

  const full = selected.length === ONBOARDING_GENRE_COUNT;
  const changed = selected.length !== baseline.length || selected.some((g) => !baseline.includes(g));

  const toggle = (genre: Genre) => {
    if (selected.includes(genre)) setSelected(selected.filter((g) => g !== genre));
    else if (full) toast.info(`You have picked ${ONBOARDING_GENRE_COUNT}. Tap one of them to swap it.`);
    else setSelected([...selected, genre]);
  };

  const save = async () => {
    setSaving(true);
    try {
      const result = await handleUpdateProfile({ preferredGenres: selected });
      if (!result.success || !result.data) {
        toast.error(result.message);
        return;
      }
      setUser(result.data);
      setBaseline(result.data.preferredGenres);
      toast.success("Genres saved. Your recommendations will follow.");
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {full ? "Three picked." : `Pick ${ONBOARDING_GENRE_COUNT - selected.length} more.`} Bimba uses these to choose films for you.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {GENRES.map((genre) => {
          const isSelected = selected.includes(genre);
          const locked = full && !isSelected;
          const color = GENRE_COLOR[genre];
          return (
            <button
              key={genre}
              type="button"
              onClick={() => toggle(genre)}
              aria-pressed={isSelected}
              aria-disabled={locked}
              style={{ "--g": color } as React.CSSProperties}
              className={cn(
                "flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-gold",
                isSelected
                  ? "border-(--g) bg-[color-mix(in_srgb,var(--g)_22%,transparent)] text-ivory"
                  : "border-white/15 bg-white/[0.03] text-ivory/90 hover:border-[color-mix(in_srgb,var(--g)_70%,transparent)]",
                locked && "cursor-not-allowed opacity-55",
              )}
            >
              {isSelected && <Check className="size-3.5" style={{ color }} strokeWidth={3} aria-hidden />}
              {genre}
            </button>
          );
        })}
      </div>
      <Button onClick={save} disabled={!full || !changed || saving} className="mt-5">
        {saving ? "Saving…" : "Save genres"}
      </Button>
    </div>
  );
}
