import { cache } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import axios from "axios";
import { ArrowLeft, Award } from "lucide-react";
import PosterImage from "@/components/PosterImage";
import FilmSection from "@/components/landing/FilmSection";
import { getMovieById } from "@/lib/api/movie";
import { getSimilarMovies } from "@/lib/api/recommendation";
import { exploreHref, splitPeople } from "@/lib/explore";
import { GENRE_COLOR } from "@/lib/genre-style";
import { ROUTES } from "@/lib/routes";
import { API_BASE_URL, backdropSrc, formatRuntime } from "@/lib/utils";
import type { Movie } from "@/types/movie";
import type { SimilarMovie } from "@/types/recommendation";
import MovieActions from "./_components/MovieActions";

// A film that was just changed or rated should show up right away.
export const dynamic = "force-dynamic";

// Used by the page and by the tab title, but fetched once per request.
// A wrong or missing id is a normal "not found"; any other failure is shown by error.tsx.
const loadMovie = cache(async (id: string): Promise<Movie | null> => {
  try {
    return (await getMovieById(id)).data;
  } catch (error) {
    if (axios.isAxiosError(error) && (error.response?.status === 400 || error.response?.status === 404)) return null;
    throw error;
  }
});

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const movie = await loadMovie(id).catch(() => null);
  if (!movie) return { title: "Film not found · Bimba" };
  return { title: `${movie.title} (${movie.year}) · Bimba`, description: movie.synopsis.slice(0, 160) };
}

// Why a similar film is on the list: the clearest thing it has in common with this one.
function similarReason(movie: Movie): string | undefined {
  const similarity = (movie as SimilarMovie).similarity;
  if (!similarity) return undefined;
  if (similarity.sharedDirectors.length > 0) return `Same director: ${similarity.sharedDirectors[0]}`;
  if (similarity.sharedCast.length > 0) return `With ${similarity.sharedCast[0]}`;
  if (similarity.sharedGenres.length > 0) return `Shares: ${similarity.sharedGenres.join(", ")}`;
  return undefined;
}

// A list of names where each name opens Explore with that person's films.
function People({ names }: { names: string[] }) {
  return (
    <>
      {names.map((name, i) => (
        <span key={name}>
          <Link href={exploreHref({ person: name })} className="underline-offset-4 transition-colors hover:text-gold hover:underline">
            {name}
          </Link>
          {i < names.length - 1 && ", "}
        </span>
      ))}
    </>
  );
}

export default async function MoviePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movie = await loadMovie(id);
  if (!movie) notFound();

  // if the similar films cannot be loaded the rest of the page still works
  const similar = await getSimilarMovies(id, 6)
    .then((response) => response.data)
    .catch(() => [] as SimilarMovie[]);

  const meta = [movie.year, formatRuntime(movie.runtimeMinutes), movie.language].filter(Boolean).join("  ·  ");

  return (
    <>
      <section className="relative isolate overflow-hidden">
        {/* the film's wide picture, kept dim and faded so the text stays easy to read */}
        {movie.backdropUrl && (
          <div aria-hidden className="absolute inset-0 -z-10">
            <Image
              src={backdropSrc(movie.backdropUrl)}
              alt=""
              fill
              priority
              sizes="100vw"
              quality={85}
              unoptimized={movie.backdropUrl.startsWith(API_BASE_URL)}
              className="object-cover object-top opacity-35"
            />
            <div className="absolute inset-0 bg-linear-to-t from-background via-background/70 to-background/30" />
            <div className="absolute inset-0 bg-linear-to-r from-background/80 via-transparent to-transparent" />
          </div>
        )}

        <div className="mx-auto max-w-7xl px-4 pt-6 pb-14 sm:px-6 lg:pb-20">
          <Link
            href={ROUTES.explore}
            className="inline-flex items-center gap-1.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" /> All films
          </Link>

          <div className="mt-6 grid gap-8 md:grid-cols-[17rem_1fr] md:gap-12 lg:grid-cols-[20rem_1fr]">
            <div className="mx-auto w-44 md:mx-0 md:w-auto">
              <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/50">
                <PosterImage posterUrl={movie.posterUrl} title={movie.title} priority sizes="(min-width: 1024px) 20rem, 14rem" />
              </div>
            </div>

            <div className="min-w-0">
              <ul className="flex flex-wrap gap-2" aria-label="Genres">
                {movie.genres.map((genre) => (
                  <li key={genre}>
                    <Link
                      href={`${ROUTES.explore}?genre=${encodeURIComponent(genre)}`}
                      className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-sm transition-colors hover:bg-white/10"
                    >
                      <span aria-hidden className="size-2 rounded-full" style={{ backgroundColor: GENRE_COLOR[genre] }} />
                      {genre}
                    </Link>
                  </li>
                ))}
              </ul>

              <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl">{movie.title}</h1>
              {movie.titleNepali && (
                <p lang="ne" className="font-devanagari mt-2 text-xl text-foreground/80 sm:text-2xl">
                  {movie.titleNepali}
                </p>
              )}
              <p className="mt-3 text-muted-foreground">{meta}</p>

              <MovieActions movie={movie} />

              <h2 className="mt-10 text-xs font-semibold tracking-[0.18em] text-gold uppercase">Story</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-foreground/90">{movie.synopsis}</p>

              {movie.accolades && movie.accolades.length > 0 && (
                <>
                  <h2 className="mt-8 text-xs font-semibold tracking-[0.18em] text-gold uppercase">Awards and recognition</h2>
                  <ul className="mt-3 max-w-2xl space-y-2">
                    {movie.accolades.map((line) => (
                      <li key={line} className="flex items-start gap-2.5 text-foreground/90">
                        <Award className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <dl className="mt-8 grid max-w-2xl gap-x-8 gap-y-5 sm:grid-cols-[auto_1fr]">
                {movie.director && (
                  <>
                    <dt className="text-sm text-muted-foreground">Director</dt>
                    <dd>
                      <People names={splitPeople(movie.director)} />
                    </dd>
                  </>
                )}
                {movie.cast.length > 0 && (
                  <>
                    <dt className="text-sm text-muted-foreground">Cast</dt>
                    <dd>
                      <People names={movie.cast.slice(0, 8)} />
                    </dd>
                  </>
                )}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <FilmSection
        title="Similar picks"
        movies={similar}
        reason={similarReason}
        linkLabel="Explore all films"
        className="pt-4 pb-16"
      />
    </>
  );
}
