import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MovieCard from "@/components/MovieCard";
import { ROUTES } from "@/lib/routes";
import type { Movie } from "@/types/movie";

interface FilmSectionProps {
  title: string;
  movies: Movie[];
  id?: string;
  // where the link on the right goes (default: Explore)
  href?: string;
  linkLabel?: string;
  // a row that has no page of its own (for example the personal picks) shows no link
  hideLink?: boolean;
  // a short line under each film, e.g. why it was recommended
  reason?: (movie: Movie) => string | undefined;
  // show the person's own star rating under each film
  showRating?: boolean;
  className?: string;
}

export default function FilmSection({
  title,
  movies,
  id,
  href = ROUTES.explore,
  linkLabel = "Explore all films",
  hideLink,
  reason,
  showRating,
  className = "py-12",
}: FilmSectionProps) {
  if (movies.length === 0) return null;
  return (
    <section id={id} className={`mx-auto max-w-7xl scroll-mt-24 px-4 sm:px-6 ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <h2 className="text-2xl sm:text-3xl">{title}</h2>
        {!hideLink && (
          <Link href={href} className="flex shrink-0 items-center gap-1 py-2 text-sm font-semibold text-primary hover:underline sm:py-0">
            {linkLabel} <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {movies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} reason={reason?.(movie)} showRating={showRating} />
        ))}
      </div>
    </section>
  );
}
