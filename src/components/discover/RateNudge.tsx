import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

// Shown to people who have rated fewer than `goal` films. It disappears for everyone else.
export default function RateNudge({ rated, goal = 5 }: { rated: number; goal?: number }) {
  if (rated >= goal) return null;
  const percent = Math.round((rated / goal) * 100);
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-gold/25 bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
            <Star className="size-5" aria-hidden />
          </span>
          <div>
            <p className="font-semibold">
              Rate {goal} films to sharpen your recommendations
            </p>
            <p className="text-sm text-muted-foreground">
              {rated} of {goal} rated
            </p>
          </div>
        </div>
        <div className="flex items-center gap-5 sm:w-1/2 sm:justify-end">
          <div
            role="progressbar"
            aria-label="Films rated"
            aria-valuemin={0}
            aria-valuemax={goal}
            aria-valuenow={rated}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10 sm:max-w-56"
          >
            <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${percent}%` }} />
          </div>
          <Link href="#recommended" className="flex shrink-0 items-center gap-1 py-2 text-sm font-semibold text-gold hover:underline">
            Start with these <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
