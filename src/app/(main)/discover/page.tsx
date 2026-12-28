import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MoodRow from "@/components/discover/MoodRow";
import RateNudge from "@/components/discover/RateNudge";
import FilmSection from "@/components/landing/FilmSection";
import Hero from "@/components/landing/Hero";
import { Button } from "@/components/ui/button";
import { getMine } from "@/lib/api/interaction";
import { getAllMovies, getFeaturedMoviesPublic } from "@/lib/api/movie";
import { getRecommendedForMe } from "@/lib/api/recommendation";
import { getUserData } from "@/lib/cookies";
import { dailyPick, pickAcclaimed } from "@/lib/discovery";
import { ROUTES } from "@/lib/routes";
import type { Movie } from "@/types/movie";
import type { RecommendedMovie } from "@/types/recommendation";

// Personal and different every day, so this page is built on each request.
export const dynamic = "force-dynamic";

const PER_ROW = 6;
const RATE_GOAL = 5;
// Bimba has no festival or release-season data yet, so "festive picks" are feel-good genres, rotated daily.
const FESTIVE_GENRES = ["Comedy", "Family", "Musical"];

// One part of the page failing must not break the whole page.
async function safe<T>(promise: Promise<T>, fallback: T): Promise<T> {
  try {
    return await promise;
  } catch {
    return fallback;
  }
}

export default async function DiscoverPage() {
  const [user, heroFilms, recommended, watchlist, rated, all] = await Promise.all([
    getUserData(),
    safe(getFeaturedMoviesPublic(), [] as Movie[]),
    safe(getRecommendedForMe(PER_ROW).then((r) => r.data), null as RecommendedMovie[] | null),
    safe(getMine("watchlist", { limit: PER_ROW }).then((r) => r.data), [] as Movie[]),
    safe(getMine("rated", { limit: 1 }).then((r) => r.meta?.total ?? 0), 0),
    safe(getAllMovies(), null as Movie[] | null),
  ]);

  // a film appears in one row only: recommended first, then the watchlist, then the rest
  const shown = new Set<string>([...(recommended ?? []), ...watchlist].map((m) => m._id));
  const fresh = (movies: Movie[]) => movies.filter((m) => !shown.has(m._id));
  const take = (movies: Movie[]) => {
    const picked = movies.slice(0, PER_ROW);
    picked.forEach((m) => shown.add(m._id));
    return picked;
  };

  const acclaimed = all ? take(pickAcclaimed(fresh(all), PER_ROW)) : [];
  const festive = all ? take(dailyPick(fresh(all).filter((m) => m.genres.some((g) => FESTIVE_GENRES.includes(g))), PER_ROW, "festive")) : [];
  const newest = all ? take(fresh([...all].sort((a, b) => b.year - a.year || b.createdAt.localeCompare(a.createdAt)))) : [];

  return (
    <>
      <Hero
        movies={heroFilms}
        eyebrow={user ? `Namaste, ${user.username}` : "Your personal cinema"}
        title="What will you watch tonight?"
        description="Nepali films chosen for your taste, fresh every day."
        actions={
          <>
            <Button asChild size="lg">
              <Link href="#recommended">
                See your picks <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-background/40 backdrop-blur-sm">
              <Link href={ROUTES.explore}>Explore all films</Link>
            </Button>
          </>
        }
      />

      <div className="pt-2">
        <RateNudge rated={rated} goal={RATE_GOAL} />
      </div>

      {recommended === null && all === null ? (
        <p className="mx-auto max-w-7xl px-4 py-16 text-center text-muted-foreground sm:px-6">
          Films could not be loaded right now. Please check that the Bimba server is running and refresh the page.
        </p>
      ) : (
        <>
          <FilmSection
            id="recommended"
            title="Recommended for you"
            movies={recommended ?? []}
            reason={(movie) => (movie as RecommendedMovie).recommendation?.reason}
          />
          <FilmSection title="Critically acclaimed" movies={acclaimed} className="py-8" />
          <FilmSection
            title="Your watchlist"
            movies={watchlist}
            href={ROUTES.library}
            linkLabel="Open your library"
            className="py-8"
          />
          <FilmSection title="Festive picks" movies={festive} className="py-8" />
          <MoodRow className="py-8" />
          <FilmSection title="New releases" movies={newest} className="pt-8 pb-16" />
        </>
      )}
    </>
  );
}
