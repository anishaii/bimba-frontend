import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ExternalLink, Pencil, Plus, Star } from "lucide-react";
import Pagination from "@/components/Pagination";
import PosterImage from "@/components/PosterImage";
import { Button } from "@/components/ui/button";
import { getMovies } from "@/lib/api/movie";
import { GENRES, LANGUAGES, type Genre, type Language } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import type { Movie, MovieSort } from "@/types/movie";
import DeleteFilmButton from "./_components/DeleteFilmButton";
import FilmFilters from "./_components/FilmFilters";

export const metadata: Metadata = { title: "Films · Admin · Bimba" };
export const dynamic = "force-dynamic";

const PAGE_SIZE = 20;
const SORTS: MovieSort[] = ["newest", "oldest", "title"];
const ROW = "grid grid-cols-[48px_1fr_auto] items-center gap-x-4 md:grid-cols-[48px_minmax(0,2fr)_64px_100px_minmax(0,1.5fr)_auto]";

type Params = Record<string, string | string[] | undefined>;
const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

function parse(params: Params) {
  const page = Number(one(params.page));
  const genre = one(params.genre);
  const language = one(params.language);
  const sort = one(params.sort);
  return {
    page: Number.isInteger(page) && page >= 1 ? page : 1,
    search: (one(params.search) ?? "").trim().slice(0, 100) || undefined,
    genre: GENRES.includes(genre as Genre) ? (genre as Genre) : undefined,
    language: LANGUAGES.includes(language as Language) ? (language as Language) : undefined,
    sort: SORTS.includes(sort as MovieSort) ? (sort as MovieSort) : ("title" as MovieSort),
  };
}

export default async function AdminFilmsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const query = parse(await searchParams);

  let movies: Movie[] = [];
  let total = 0;
  let totalPages = 1;
  let featuredCount: number | null = null;
  let failed = false;
  try {
    const [list, featured] = await Promise.all([getMovies({ ...query, limit: PAGE_SIZE }), getMovies({ featured: true, limit: 1 })]);
    movies = list.data;
    total = list.meta?.total ?? list.data.length;
    totalPages = Math.max(1, list.meta?.totalPages ?? 1);
    featuredCount = featured.meta?.total ?? null;
  } catch {
    failed = true;
  }

  const hrefFor = (page: number) => {
    const next = new URLSearchParams();
    if (query.search) next.set("search", query.search);
    if (query.genre) next.set("genre", query.genre);
    if (query.language) next.set("language", query.language);
    if (query.sort !== "title") next.set("sort", query.sort);
    if (page > 1) next.set("page", String(page));
    const text = next.toString();
    return text ? `${ROUTES.adminFilms}?${text}` : ROUTES.adminFilms;
  };

  // the last film on a page was deleted: go to the new last page
  if (!failed && movies.length === 0 && total > 0 && query.page > totalPages) redirect(hrefFor(totalPages));

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl">Films</h1>
          {!failed && (
            <p className="mt-1 text-sm text-muted-foreground">
              {total} {total === 1 ? "film" : "films"}
              {featuredCount !== null && <> · {featuredCount} on the landing page (it shows up to 6)</>}
            </p>
          )}
        </div>
        <Button asChild>
          <Link href={ROUTES.adminNewFilm}>
            <Plus /> Add film
          </Link>
        </Button>
      </div>

      <div className="mt-6">
        <FilmFilters />
      </div>

      {failed ? (
        <p role="alert" className="mt-10 rounded-xl border border-border p-6 text-center text-muted-foreground">
          The films could not be loaded. Is the backend running?
        </p>
      ) : movies.length === 0 ? (
        <p className="mt-10 rounded-xl border border-border p-6 text-center text-muted-foreground">
          {query.search || query.genre || query.language ? "No film matches these filters." : "There are no films yet."}
        </p>
      ) : (
        <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card/60">
          <div className={`${ROW} hidden border-b border-border px-4 py-3 text-xs font-medium tracking-wide text-muted-foreground uppercase md:grid`}>
            <span aria-hidden />
            <span>Title</span>
            <span>Year</span>
            <span>Language</span>
            <span>Genres</span>
            <span className="w-[132px] text-right">Actions</span>
          </div>
          <ul className="divide-y divide-border">
            {movies.map((movie) => (
              <li key={movie._id} className={`${ROW} px-4 py-3`}>
                <div className="relative aspect-[2/3] w-12 overflow-hidden rounded-md bg-secondary">
                  <PosterImage posterUrl={movie.posterUrl} title={movie.title} sizes="48px" className="text-[0px]" />
                </div>
                <div className="min-w-0">
                  <p className="flex items-center gap-2">
                    <span className="truncate font-medium">{movie.title}</span>
                    {movie.featured && (
                      <span className="flex shrink-0 items-center gap-1 rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-xs text-gold">
                        <Star className="size-3" aria-hidden /> Featured
                      </span>
                    )}
                  </p>
                  <p className="truncate text-xs text-muted-foreground md:hidden">
                    {movie.year} · {movie.language} · {movie.genres.join(", ")}
                  </p>
                  {movie.titleNepali && (
                    <p lang="ne" className="hidden truncate text-xs text-muted-foreground md:block">
                      {movie.titleNepali}
                    </p>
                  )}
                </div>
                <span className="hidden text-sm md:block">{movie.year}</span>
                <span className="hidden truncate text-sm md:block">{movie.language}</span>
                <span className="hidden truncate text-sm text-muted-foreground md:block">{movie.genres.join(", ")}</span>
                <div className="flex items-center justify-end">
                  <Link
                    href={ROUTES.movie(movie._id)}
                    aria-label={`View ${movie.title} on the site`}
                    className="hidden size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:flex"
                  >
                    <ExternalLink className="size-4" />
                  </Link>
                  <Link
                    href={ROUTES.adminFilm(movie._id)}
                    aria-label={`Edit ${movie.title}`}
                    className="flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <Pencil className="size-4" />
                  </Link>
                  <DeleteFilmButton id={movie._id} title={movie.title} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Pagination page={query.page} totalPages={totalPages} hrefFor={hrefFor} />
    </div>
  );
}
