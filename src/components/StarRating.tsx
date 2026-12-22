"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  // 0.5 to 5 in half steps, or null when not rated
  value: number | null;
  // called with the new rating, or null to remove it
  onChange: (value: number | null) => void;
  disabled?: boolean;
}

// Five stars in half steps: the left half of a star is x.5, the right half is x.
// Tapping the rating you already gave removes it.
export default function StarRating({ value, onChange, disabled }: StarRatingProps) {
  const [hover, setHover] = useState<number | null>(null);
  const shown = hover ?? value ?? 0;

  const pick = (rating: number) => onChange(rating === value ? null : rating);

  return (
    <div className="flex items-center gap-3">
      <div role="group" aria-label="Your rating" className="flex" onMouseLeave={() => setHover(null)}>
        {[1, 2, 3, 4, 5].map((star) => {
          const full = shown >= star;
          const half = !full && shown >= star - 0.5;
          return (
            <span key={star} className="relative size-9 sm:size-8">
              <Star className="absolute inset-0 size-full text-white/25" strokeWidth={1.5} aria-hidden />
              {(full || half) && (
                <span className={cn("absolute inset-y-0 left-0 overflow-hidden", full ? "w-full" : "w-1/2")}>
                  <Star className="size-9 fill-gold text-gold sm:size-8" strokeWidth={1.5} aria-hidden />
                </span>
              )}
              {([star - 0.5, star] as const).map((rating, i) => (
                <button
                  key={rating}
                  type="button"
                  disabled={disabled}
                  aria-label={`${rating} stars`}
                  aria-pressed={value === rating}
                  onClick={() => pick(rating)}
                  onMouseEnter={() => setHover(rating)}
                  onFocus={() => setHover(rating)}
                  onBlur={() => setHover(null)}
                  className={cn(
                    "absolute inset-y-0 w-1/2 cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-wait",
                    i === 0 ? "left-0 rounded-l-sm" : "right-0 rounded-r-sm",
                  )}
                />
              ))}
            </span>
          );
        })}
      </div>
      <span className="min-w-24 text-sm text-muted-foreground" aria-live="polite">
        {hover ?? value ? `${hover ?? value} of 5` : "Tap to rate"}
      </span>
    </div>
  );
}
