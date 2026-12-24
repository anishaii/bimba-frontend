import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import FilmForm from "../_components/FilmForm";

export const metadata: Metadata = { title: "Add film · Admin · Bimba" };

export default function NewFilmPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <Link href={ROUTES.adminFilms} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ChevronLeft className="size-4" aria-hidden /> Films
      </Link>
      <h1 className="mt-2 mb-6 text-3xl">Add a film</h1>
      <FilmForm />
    </div>
  );
}
