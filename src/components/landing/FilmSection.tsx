import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MovieCard from "@/components/MovieCard";
import { ROUTES } from "@/lib/routes";
import type { Movie } from "@/types/movie";

interface FilmSectionProps {
  title: string;
  movies: Movie[];
}

export default function FilmSection({ title, movies }: FilmSectionProps) {
  if (movies.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <h2 className="text-3xl sm:text-4xl">{title}</h2>
        <Link
          href={ROUTES.explore}
          className="flex shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          Explore all films <ArrowRight className="size-4" />
        </Link>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {movies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
