import type { Metadata } from "next";
import Link from "next/link";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";
import { Button } from "@/components/ui/button";
import { getMine } from "@/lib/api/interaction";
import { ROUTES } from "@/lib/routes";
import type { Movie } from "@/types/movie";
import LibraryTabs, { TABS, type LibraryTab } from "./_components/LibraryTabs";

export const metadata: Metadata = { title: "Your library · Bimba" };

// Personal, so this page is built on each request.
export const dynamic = "force-dynamic";

const PAGE_SIZE = 24;

const EMPTY: Record<LibraryTab, { title: string; text: string; cta: string; href: string }> = {
  watchlist: {
    title: "Your watchlist is empty",
    text: "Tap the bookmark on any film to keep it here for later.",
    cta: "Find films to save",
    href: ROUTES.explore,
  },
  watched: {
    title: "You have not logged any films",
    text: "Use the Log button to record a film you watched. Rated films show up here too.",
    cta: "Find a film to log",
    href: ROUTES.explore,
  },
  liked: {
    title: "No liked films yet",
    text: "Tap the heart on films you love. They also help Bimba understand your taste.",
    cta: "Browse films",
    href: ROUTES.explore,
  },
  rated: {
    title: "You have not rated any films",
    text: "Open a film and give it stars. Ratings are what make your recommendations better.",
    cta: "See your recommendations",
    href: ROUTES.discover,
  },
};

type Loaded = { movies: Movie[]; total: number; totalPages: number };

const load = async (tab: LibraryTab, page: number, limit: number): Promise<Loaded> => {
  const response = await getMine(tab, { page, limit });
  return {
    movies: response.data,
    total: response.meta?.total ?? response.data.length,
    totalPages: Math.max(1, response.meta?.totalPages ?? 1),
  };
};

export default async function WatchlistPage({ searchParams }: { searchParams: Promise<{ tab?: string; page?: string }> }) {
  const raw = await searchParams;
  const tab: LibraryTab = TABS.find((t) => t.id === raw.tab)?.id ?? "watchlist";
  const page = Number.isInteger(Number(raw.page)) && Number(raw.page) > 0 ? Number(raw.page) : 1;

  // the open list, plus a one-film request for each of the other two just to know how many they hold
  const others = TABS.filter((t) => t.id !== tab);
  const settled = await Promise.allSettled([load(tab, page, PAGE_SIZE), ...others.map((t) => load(t.id, 1, 1))]);

  const current = settled[0].status === "fulfilled" ? settled[0].value : null;
  const counts: Record<LibraryTab, number | null> = { watchlist: null, watched: null, liked: null, rated: null };
  counts[tab] = current?.total ?? null;
  others.forEach((t, i) => {
    const result = settled[i + 1];
    counts[t.id] = result.status === "fulfilled" ? result.value.total : null;
  });

  const hrefFor = (p: number) => `/library?${new URLSearchParams({ ...(tab !== "watchlist" && { tab }), ...(p > 1 && { page: String(p) }) })}`.replace(/\?$/, "");
  const empty = EMPTY[tab];

  return (
    <main className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6">
      <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Your films</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">Your library</h1>

      <div className="mt-8">
        <LibraryTabs active={tab} counts={counts} />
      </div>

      {current === null ? (
        <p className="py-20 text-center text-muted-foreground">
          Your films could not be loaded right now. Please check that the Bimba server is running and refresh the page.
        </p>
      ) : current.movies.length === 0 ? (
        <div className="flex flex-col items-center py-20 text-center">
          {current.total > 0 ? (
            <>
              <h2 className="text-2xl">That page does not exist</h2>
              <Button asChild size="lg" className="mt-6">
                <Link href={hrefFor(1)}>Go to the first page</Link>
              </Button>
            </>
          ) : (
            <>
              <h2 className="text-2xl">{empty.title}</h2>
              <p className="mt-2 max-w-md text-muted-foreground">{empty.text}</p>
              <Button asChild size="lg" className="mt-6">
                <Link href={empty.href}>{empty.cta}</Link>
              </Button>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {current.movies.map((movie, i) => (
              <MovieCard key={movie._id} movie={movie} priority={i < 6} showRating={tab === "rated" || tab === "watched"} />
            ))}
          </div>
          <Pagination page={page} totalPages={current.totalPages} hrefFor={hrefFor} />
        </>
      )}
    </main>
  );
}
