"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import TrailerDialog from "@/components/landing/TrailerDialog";
import { ROUTES } from "@/lib/routes";
import { API_BASE_URL, backdropSrc, cn } from "@/lib/utils";
import type { Movie } from "@/types/movie";

const SLIDE_MS = 6000;
const MAX_SLIDES = 6;

// true when the person asked their device for less motion
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeToMotion = (callback: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

// Full-width picture of a featured film behind the text. A dark fade from the left keeps the text readable
// and blends the picture into the page. The films come from the backend (npm run feature -- ids).
// With no featured films (or if the server is down) it falls back to the static picture /images/hero.png.
interface HeroProps {
  movies: Movie[];
  // the words and buttons on the left (the landing page copy is the default)
  eyebrow?: string;
  title?: string;
  description?: string;
  actions?: React.ReactNode;
}

export default function Hero({
  movies,
  eyebrow = "A new way to discover Nepali cinema",
  title = "Find stories that stay with you.",
  description = "From celebrated classics to overlooked masterpieces, find Nepali films that match your taste.",
  actions,
}: HeroProps) {
  const slides = movies.filter((m) => m.backdropUrl).slice(0, MAX_SLIDES);
  const count = slides.length;

  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState<number[]>([0, 1]); // only the current and the next picture are loaded early
  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  const [chosenPlaying, setChosenPlaying] = useState<boolean | null>(null); // null until the person presses pause or play
  const playing = chosenPlaying ?? !reducedMotion; // with reduced motion the slideshow starts stopped
  const [hovering, setHovering] = useState(false);
  const [trailer, setTrailer] = useState<Movie | null>(null);

  const goTo = (index: number) => {
    const next = (index + count) % count;
    setActive(next);
    setLoaded((current) => [...new Set([...current, next, (next + 1) % count])]);
  };

  const autoplay = playing && !hovering && !trailer && count > 1;
  useEffect(() => {
    if (!autoplay) return;
    const timer = setTimeout(() => goTo(active + 1), SLIDE_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, active, count]);

  const current = slides[active];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured Nepali films"
      className="relative isolate overflow-hidden"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      {/* pictures */}
      <div className="absolute inset-0 -z-10 bg-background" aria-hidden="true">
        {count === 0 ? (
          <Image src="/images/hero.png" alt="" fill priority sizes="100vw" className="object-cover object-center" />
        ) : (
          slides.map((movie, i) =>
            loaded.includes(i) ? (
              <Image
                key={movie._id}
                src={backdropSrc(movie.backdropUrl!)}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                quality={85}
                unoptimized={movie.backdropUrl!.startsWith(API_BASE_URL)}
                className={cn(
                  "object-cover object-center transition-opacity duration-1000 motion-reduce:transition-none",
                  i === active ? "opacity-100" : "opacity-0",
                )}
              />
            ) : null,
          )
        )}

        {/* fades: dark on the left for the text, soft edges top and bottom so nothing ends in a hard line */}
        <div className="absolute inset-0 bg-linear-to-b from-background/80 via-background/30 to-background/85 lg:hidden" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-background from-15% via-background/80 via-45% to-transparent to-80% lg:block" />
        <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-background/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="mx-auto flex min-h-[620px] max-w-7xl flex-col justify-between gap-10 px-4 py-14 sm:px-6 lg:min-h-[660px] lg:py-20">
        <div className="my-auto max-w-xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">{eyebrow}</p>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-4 max-w-md text-foreground/80">{description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {actions ?? (
              <>
                <Button asChild size="lg">
                  <Link href={ROUTES.register}>
                    Discover your films <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-background/40 backdrop-blur-sm">
                  <Link href={ROUTES.explore}>Explore collection</Link>
                </Button>
              </>
            )}
          </div>
        </div>

        {current && (
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            {/* slide controls */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setChosenPlaying(!playing)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                className="flex size-11 items-center justify-center rounded-full text-foreground/80 transition-colors hover:text-gold focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
              </button>
              <div className="flex items-center" role="group" aria-label="Choose a film">
                {slides.map((movie, i) => (
                  <button
                    key={movie._id}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show ${movie.title}`}
                    aria-current={i === active}
                    className="group flex h-11 items-center px-1 focus-visible:outline-none"
                  >
                    <span
                      className={cn(
                        "h-1.5 rounded-full transition-all group-focus-visible:ring-2 group-focus-visible:ring-ring",
                        i === active ? "w-8 bg-gold" : "w-3 bg-white/35 group-hover:bg-white/60",
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* the film on screen */}
            <div
              key={current._id}
              aria-live={playing ? "off" : "polite"}
              className="w-full max-w-sm rounded-xl border border-white/15 bg-background/55 p-4 backdrop-blur-md animate-in fade-in duration-700"
            >
              <p className="text-[11px] font-semibold tracking-[0.2em] text-gold uppercase">Now showing</p>
              <p className="mt-1 font-heading text-2xl leading-tight text-foreground">{current.title}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {current.year} · {current.genres.slice(0, 2).join(", ")}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {current.trailerKey && (
                  <Button size="sm" variant="outline" onClick={() => setTrailer(current)}>
                    <Play /> Watch trailer
                  </Button>
                )}
                <Button asChild size="sm" variant="ghost">
                  <Link href={ROUTES.movie(current._id)}>View film</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      <TrailerDialog movie={trailer} onClose={() => setTrailer(null)} />
    </section>
  );
}
