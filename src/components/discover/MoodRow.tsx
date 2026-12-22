import Link from "next/link";
import { ArrowRight, Film, Heart, Moon, Smile, Sparkles, type LucideIcon } from "lucide-react";
import { MOODS } from "@/lib/constants";
import { GENRE_COLOR } from "@/lib/genre-style";
import { ROUTES } from "@/lib/routes";

// Each mood takes the colour of its first genre, so the row is not one flat green.
const MOOD_ICON: Record<(typeof MOODS)[number]["slug"], LucideIcon> = {
  "thought-provoking": Sparkles,
  "dark-mysterious": Moon,
  heartwarming: Heart,
  laugh: Smile,
  "stories-of-nepal": Film,
};

export default function MoodRow({ className = "py-12" }: { className?: string }) {
  return (
    <section className={`mx-auto max-w-7xl px-4 sm:px-6 ${className}`}>
      <h2 className="text-3xl sm:text-4xl">Explore by mood</h2>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {MOODS.map((mood) => {
          const Icon = MOOD_ICON[mood.slug];
          const color = GENRE_COLOR[mood.genres[0]];
          return (
            <Link
              key={mood.slug}
              href={`${ROUTES.explore}?mood=${mood.slug}`}
              style={{ "--m": color } as React.CSSProperties}
              className="group flex min-h-28 flex-col justify-between rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-(--m)/70 hover:bg-[color-mix(in_srgb,var(--m)_10%,var(--card))]"
            >
              <Icon className="size-5" style={{ color }} aria-hidden />
              <span className="flex items-end justify-between gap-2">
                <span className="text-[15px] leading-snug font-semibold">{mood.label}</span>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
