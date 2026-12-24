import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import axios from "axios";
import { ChevronLeft, ExternalLink } from "lucide-react";
import { getMovieById } from "@/lib/api/movie";
import { ROUTES } from "@/lib/routes";
import type { Movie } from "@/types/movie";
import FilmForm from "../_components/FilmForm";

export const metadata: Metadata = { title: "Edit film · Admin · Bimba" };
export const dynamic = "force-dynamic";

export default async function EditFilmPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  let movie: Movie;
  try {
    movie = (await getMovieById(id)).data;
  } catch (error) {
    // an unknown or malformed id is a normal "not found"; anything else (backend down) shows the error page
    if (axios.isAxiosError(error) && (error.response?.status === 404 || error.response?.status === 400)) notFound();
    throw error;
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Link href={ROUTES.adminFilms} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ChevronLeft className="size-4" aria-hidden /> Films
      </Link>
      <div className="mt-2 mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl">Edit film</h1>
        <Link href={ROUTES.movie(movie._id)} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          View on the site <ExternalLink className="size-3.5" aria-hidden />
        </Link>
      </div>
      <FilmForm movie={movie} />
    </div>
  );
}
