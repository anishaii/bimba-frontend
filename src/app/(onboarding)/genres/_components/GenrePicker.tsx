"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, LogOut } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { GENRES, ONBOARDING_GENRE_COUNT, type Genre } from "@/lib/constants";
import { handleOnboarding } from "@/lib/actions/auth-action";
import { useAuth } from "@/lib/context/AuthContext";
import { GENRE_STYLE } from "@/lib/genre-style";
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
    <main className="flex flex-1 flex-col">
      <section className="pt-6 text-center sm:pt-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
          {user ? `Welcome, ${user.username}` : "Welcome"}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl">What do you love to watch?</h1>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          Pick {ONBOARDING_GENRE_COUNT} genres and Bimba will start suggesting Nepali films you will enjoy.
        </p>

        {/* progress: three slots that fill with the colour of each chosen genre */}
        <div className="mt-4 flex items-center justify-center gap-3" aria-live="polite">
          <ol className="flex gap-2" aria-hidden>
            {Array.from({ length: ONBOARDING_GENRE_COUNT }).map((_, i) => {
              const genre = selected[i];
              const color = genre ? GENRE_STYLE[genre].color : undefined;
              return (
                <li
                  key={i}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full border text-xs font-bold transition-all",
                    genre ? "scale-110 border-transparent text-background" : "border-dashed border-white/30 text-white/40",
                  )}
                  style={genre ? { backgroundColor: color } : undefined}
                >
                  {i + 1}
                </li>
              );
            })}
          </ol>
          <p className="text-sm text-ivory">
            {full ? "All set" : `${selected.length} of ${ONBOARDING_GENRE_COUNT} chosen`}
          </p>
        </div>
      </section>

      <section aria-label="Genres" className="mt-5 grid grid-cols-2 gap-2.5 pb-28 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
        {GENRES.map((genre) => {
          const { color, icon: Icon, hint } = GENRE_STYLE[genre];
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
                "group relative flex min-h-[72px] items-center gap-3 rounded-xl border p-3 text-left transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-gold",
                isSelected
                  ? "border-(--g) bg-[color-mix(in_srgb,var(--g)_20%,transparent)] shadow-lg shadow-black/30"
                  : "border-white/12 bg-white/[0.04] hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--g)_65%,transparent)] hover:bg-white/[0.08]",
                locked && "cursor-not-allowed opacity-50 hover:translate-y-0 hover:border-white/12 hover:bg-white/[0.04]",
              )}
            >
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-full transition-colors"
                style={{
                  backgroundColor: isSelected ? color : `color-mix(in srgb, ${color} 18%, transparent)`,
                  color: isSelected ? "#0B1210" : color,
                }}
              >
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] leading-tight font-semibold text-ivory">{genre}</span>
                <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{hint}</span>
              </span>
              {isSelected && (
                <span
                  className="absolute top-2 right-2 flex size-5 items-center justify-center rounded-full text-[11px] font-bold text-background"
                  style={{ backgroundColor: color }}
                >
                  <Check className="size-3" strokeWidth={3} aria-hidden />
                  <span className="sr-only">Choice {index + 1}</span>
                </span>
              )}
            </button>
          );
        })}
      </section>

      {/* always visible, so nobody has to scroll to find the buttons */}
      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-white/10 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-1">
            <Button variant="ghost" onClick={() => save(true)} disabled={saving !== null} className="text-muted-foreground">
              {saving === "skip" ? "Skipping…" : "Skip for now"}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => logout()}
              disabled={saving !== null}
              aria-label="Log out"
              className="text-muted-foreground"
            >
              <LogOut />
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
              `Pick ${remaining} more`
            )}
          </Button>
        </div>
      </div>
    </main>
  );
}
