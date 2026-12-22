"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { GENRES, ONBOARDING_GENRE_COUNT, type Genre } from "@/lib/constants";
import { handleOnboarding } from "@/lib/actions/auth-action";
import { useAuth } from "@/lib/context/AuthContext";
import { GENRE_COLOR } from "@/lib/genre-style";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

export default function GenrePicker({ next }: { next: string | null }) {
  const router = useRouter();
  const { user, setUser, logout } = useAuth();
  const [selected, setSelected] = useState<Genre[]>([]); // kept in the order the user tapped
  const [saving, setSaving] = useState<"continue" | "skip" | null>(null);

  const remaining = ONBOARDING_GENRE_COUNT - selected.length;
  const full = remaining === 0;

  const toggle = (genre: Genre) => {
    if (selected.includes(genre)) {
      setSelected(selected.filter((g) => g !== genre));
    } else if (full) {
      toast.info(`You have picked ${ONBOARDING_GENRE_COUNT}. Tap one of them to swap it.`);
    } else {
      setSelected([...selected, genre]);
    }
  };

  const save = async (skip: boolean) => {
    setSaving(skip ? "skip" : "continue");
    try {
      const result = await handleOnboarding({ preferredGenres: skip ? [] : selected, skip });
      if (!result.success || !result.data) {
        toast.error(result.message);
        return;
      }
      setUser(result.data);
      toast.success(skip ? "You can pick genres later from your profile." : "Great taste. Your picks are saved.");
      router.replace(next ?? ROUTES.discover);
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSaving(null);
    }
  };

  return (
    <main className="flex flex-1 flex-col justify-center">
      <button
        type="button"
        onClick={() => logout()}
        disabled={saving !== null}
        className="fixed top-6 right-5 z-10 text-sm text-muted-foreground transition-colors hover:text-ivory sm:right-8"
      >
        Log out
      </button>
      <p className="sr-only" aria-live="polite">
        {selected.length} of {ONBOARDING_GENRE_COUNT} chosen
      </p>
      <section className="pt-6 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
          {user ? `Welcome, ${user.username}` : "Welcome"}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl">What do you love to watch?</h1>
        <p className="mx-auto mt-2 max-w-lg text-muted-foreground">
          Pick {ONBOARDING_GENRE_COUNT} genres and get Nepali film recommendations.
        </p>

      </section>

      <section
        aria-label="Genres"
        className="mx-auto mt-6 flex max-w-4xl sm:mt-8 flex-wrap justify-center gap-2 pb-28 sm:gap-3"
      >
        {GENRES.map((genre) => {
          const color = GENRE_COLOR[genre];
          const index = selected.indexOf(genre);
          const isSelected = index !== -1;
          const locked = full && !isSelected;
          return (
            <button
              key={genre}
              type="button"
              onClick={() => toggle(genre)}
              aria-pressed={isSelected}
              aria-disabled={locked}
              style={{ "--g": color } as React.CSSProperties}
              className={cn(
                "flex items-center gap-2 rounded-full border px-4 py-2 text-[15px] sm:px-5 sm:py-2.5 font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-base",
                isSelected
                  ? "border-(--g) bg-[color-mix(in_srgb,var(--g)_22%,transparent)] text-ivory"
                  : "border-white/15 bg-white/[0.03] text-ivory/90 hover:border-[color-mix(in_srgb,var(--g)_70%,transparent)] hover:bg-white/[0.07]",
                locked && "cursor-not-allowed opacity-55 hover:border-white/15 hover:bg-white/[0.03]",
              )}
            >
              {isSelected ? (
                <span className="flex size-4 items-center justify-center rounded-full" style={{ backgroundColor: color }}>
                  <Check className="size-3 text-background" strokeWidth={3.5} aria-hidden />
                  <span className="sr-only">Choice {index + 1}</span>
                </span>
              ) : null}
              {genre}
            </button>
          );
        })}
      </section>

      {/* always visible, so nobody has to scroll to find the buttons */}
      <div className="fixed inset-x-0 bottom-0 z-10 bg-linear-to-t from-background via-background/90 to-transparent pt-6">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-5 pb-5">
          <div className="flex items-center gap-1">
            <Button variant="ghost" onClick={() => save(true)} disabled={saving !== null} className="text-muted-foreground">
              {saving === "skip" ? "Skipping…" : "Skip for now"}
            </Button>
          </div>
          <Button size="lg" onClick={() => save(false)} disabled={!full || saving !== null} className="min-w-44">
            {saving === "continue" ? (
              "Saving…"
            ) : full ? (
              <>
                Continue <ArrowRight />
              </>
            ) : (
              `Continue (${selected.length}/${ONBOARDING_GENRE_COUNT})`
            )}
          </Button>
        </div>
      </div>
    </main>
  );
}
