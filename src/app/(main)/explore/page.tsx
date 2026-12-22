import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";
import { getAllMovies, getMovies } from "@/lib/api/movie";
import { MOODS } from "@/lib/constants";
import { EXPLORE_PAGE_SIZE, exploreHref, filterMovies, needsWholeList, parseExploreParams } from "@/lib/explore";
import type { Movie } from "@/types/movie";
import ExploreFilters from "./_components/ExploreFilters";

export const metadata: Metadata = { title: "Explore · Bimba" };

// The list depends on the address and the logged-in user, so this page is built on each request.
export const dynamic = "force-dynamic";

// every year from the newest film to the first Nepali film in the data
const FIRST_YEAR = 1965;
const YEARS = Array.from({ length: new Date().getFullYear() - FIRST_YEAR + 1 }, (_, i) => new Date().getFullYear() - i);

interface Result {
  movies: Movie[];
  total: number;
  totalPages: number;
}

export default async function ExplorePage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = parseExploreParams(await searchParams);

  let result: Result | null = null;
  try {
    if (needsWholeList(params)) {
      // moods and people: filter the whole list here, then cut out the page
      const matches = filterMovies(await getAllMovies(), params);
      const start = (params.page - 1) * EXPLORE_PAGE_SIZE;
      result = {
        movies: matches.slice(start, start + EXPLORE_PAGE_SIZE),
        total: matches.length,
        totalPages: Math.max(1, Math.ceil(matches.length / EXPLORE_PAGE_SIZE)),
      };
    } else {
      // everything else is filtered, sorted and paged by the backend
      const response = await getMovies({
        page: params.page,
        limit: EXPLORE_PAGE_SIZE,
        search: params.search,
        genre: params.genre,
        year: params.year,
        language: params.language,
        sort: params.sort,
      });
      result = {
        movies: response.data,
        total: response.meta?.total ?? response.data.length,
        totalPages: Math.max(1, response.meta?.totalPages ?? 1),
      };
    }
  } catch {
    result = null;
  }

  const mood = MOODS.find((m) => m.slug === params.mood);
  const hrefFor = (page: number) => exploreHref({ ...params, page });

  return (
    <main className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6">
      <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Explore</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">Every Nepali film in one place</h1>

      <div className="mt-8">
        <Suspense>
          <ExploreFilters years={YEARS} moodLabel={mood?.label} person={params.person} />
        </Suspense>
      </div>

      {result === null ? (
        <p className="py-20 text-center text-muted-foreground">
          Films could not be loaded right now. Please check that the Bimba server is running and refresh the page.
        </p>
      ) : result.movies.length === 0 ? (
        <div className="py-20 text-center">
          {result.total > 0 ? (
            <>
              <h2 className="text-2xl">That page does not exist</h2>
              <p className="mt-2 text-muted-foreground">
                There are only {result.totalPages} {result.totalPages === 1 ? "page" : "pages"} of results.{" "}
                <Link href={hrefFor(1)} className="text-gold underline underline-offset-4">
                  Go to the first page
                </Link>
              </p>
            </>
          ) : (
            <>
              <h2 className="text-2xl">No films match</h2>
              <p className="mt-2 text-muted-foreground">Try a different word, or remove a filter.</p>
            </>
          )}
        </div>
      ) : (
        <>
          <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
            {result.total} {result.total === 1 ? "film" : "films"}
            {result.totalPages > 1 && ` · page ${Math.min(params.page, result.totalPages)} of ${result.totalPages}`}
          </p>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {result.movies.map((movie, i) => (
              <MovieCard key={movie._id} movie={movie} priority={i < 6} />
            ))}
          </div>
          <Pagination page={params.page} totalPages={result.totalPages} hrefFor={hrefFor} />
        </>
      )}
    </main>
  );
}
