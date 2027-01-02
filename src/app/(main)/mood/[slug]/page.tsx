import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import MovieCard from "@/components/MovieCard";
import Pagination from "@/components/Pagination";
import { getAllMovies } from "@/lib/api/movie";
import { MOODS } from "@/lib/constants";
import { dailyPick } from "@/lib/discovery";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { Movie } from "@/types/movie";

// The order changes every day and the cards show the person's own hearts, so this page is built on each request.
export const dynamic = "force-dynamic";

const PAGE_SIZE = 24;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const mood = MOODS.find((m) => m.slug === slug);
  return { title: mood ? `${mood.label} · Bimba` : "Mood not found · Bimba" };
}

export default async function MoodPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { slug } = await params;
  const mood = MOODS.find((m) => m.slug === slug);
  if (!mood) notFound();

  const rawPage = Number((await searchParams).page);
  const wantedPage = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  let films: Movie[] | null = null;
  try {
    const genres: readonly string[] = mood.genres;
    const matches = (await getAllMovies()).filter((movie) => movie.genres.some((g) => genres.includes(g)));
    // the same order all day, a new one tomorrow
    films = dailyPick(matches, matches.length, `mood:${mood.slug}`);
  } catch {
    films = null;
  }

  const totalPages = films ? Math.max(1, Math.ceil(films.length / PAGE_SIZE)) : 1;
  const page = Math.min(wantedPage, totalPages);
  const shown = films ? films.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) : [];
  const hrefFor = (p: number) => (p === 1 ? ROUTES.mood(mood.slug) : `${ROUTES.mood(mood.slug)}?page=${p}`);

  return (
    <main className="mx-auto max-w-7xl px-4 pt-6 pb-20 sm:px-6">
      <Link
        href={ROUTES.discover}
        className="inline-flex items-center gap-1.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Back to Discover
      </Link>

      <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-gold uppercase">Mood</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">{mood.label}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{mood.blurb}</p>

      <nav aria-label="Moods" className="mt-6 flex flex-wrap gap-2">
        {MOODS.map((m) => (
          <Link
            key={m.slug}
            href={ROUTES.mood(m.slug)}
            aria-current={m.slug === mood.slug ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center rounded-full border px-4 text-sm transition-colors",
              m.slug === mood.slug ? "border-gold/60 bg-gold/10 text-gold" : "border-border bg-card hover:border-white/25",
            )}
          >
            {m.label}
          </Link>
        ))}
      </nav>

      {films === null ? (
        <p className="py-20 text-center text-muted-foreground">
          Films could not be loaded right now. Please check that the Bimba server is running and refresh the page.
        </p>
      ) : films.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">No films match this mood yet.</p>
      ) : (
        <>
          <p className="mt-8 text-sm text-muted-foreground" aria-live="polite">
            {films.length} {films.length === 1 ? "film" : "films"}
            {totalPages > 1 && ` · page ${page} of ${totalPages}`}
          </p>
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {shown.map((movie, i) => (
              <MovieCard key={movie._id} movie={movie} priority={i < 6} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} hrefFor={hrefFor} />
        </>
      )}
    </main>
  );
}
