"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { handleCreateMovie, handleUpdateMovie, handleUploadPoster } from "@/lib/actions/admin-movie-action";
import { LANGUAGES } from "@/lib/constants";
import { posterJpeg } from "@/lib/image";
import { ROUTES } from "@/lib/routes";
import type { Movie } from "@/types/movie";
import { emptyFilm, filmSchema, filmToForm, toMovieInput, type FilmFormData } from "../_schema/schema";
import ChipInput from "./ChipInput";
import GenrePicker from "./GenrePicker";
import PosterPicker from "./PosterPicker";

const textarea =
  "min-h-36 w-full rounded-lg border border-input bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground transition-colors outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40 aria-invalid:border-destructive";

const smallTextarea = textarea.replace("min-h-36", "min-h-24");

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card/60 p-5 sm:p-6">
      <h2 className="mb-5 text-lg">{title}</h2>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  );
}

// One form for both adding a film and editing one (when `movie` is given).
export default function FilmForm({ movie }: { movie?: Movie }) {
  const router = useRouter();
  const editing = !!movie;
  const [poster, setPoster] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FilmFormData>({ resolver: zodResolver(filmSchema), defaultValues: movie ? filmToForm(movie) : emptyFilm });

  // returns an error message, or null when the poster is saved
  const sendPoster = async (id: string): Promise<string | null> => {
    if (!poster) return null;
    try {
      const form = new FormData();
      form.append("poster", await posterJpeg(poster), "poster.jpg");
      const result = await handleUploadPoster(id, form);
      return result.success ? null : result.message;
    } catch {
      return "Could not read that picture. Try a JPEG or PNG.";
    }
  };

  const onSubmit = async (data: FilmFormData) => {
    try {
      const input = toMovieInput(data, editing ? "edit" : "create");
      const result = editing ? await handleUpdateMovie(movie._id, input) : await handleCreateMovie(input);
      if (!result.success || !result.data) {
        if (result.message.toLowerCase().includes("already exists")) setError("title", { message: result.message });
        else toast.error(result.message);
        return;
      }

      const posterProblem = await sendPoster(result.data._id);
      if (posterProblem) {
        toast.warning(`${editing ? "Film saved" : "Film added"}, but the poster was not uploaded: ${posterProblem}`);
        // stay on the film so the poster can be tried again
        router.push(ROUTES.adminFilm(result.data._id));
        router.refresh();
        return;
      }
      toast.success(editing ? "Film saved" : "Film added");
      router.push(ROUTES.adminFilms);
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const invalid = (name: keyof FilmFormData) => !!errors[name];
  const describe = (name: keyof FilmFormData) => (errors[name] ? `${name}-error` : undefined);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <Section title="Basics">
        <div className="grid gap-5 md:grid-cols-2">
          <Field id="title" label="Title (English letters)" error={errors.title?.message}>
            <Input id="title" placeholder="Chhakka Panja" aria-invalid={invalid("title")} aria-describedby={describe("title")} {...register("title")} />
          </Field>
          <Field id="titleNepali" label="Title in Nepali (optional)" error={errors.titleNepali?.message} hint="Shown on the film page only.">
            <Input id="titleNepali" lang="ne" placeholder="छक्का पन्जा" {...register("titleNepali")} />
          </Field>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          <Field id="year" label="Year" error={errors.year?.message}>
            <Input id="year" inputMode="numeric" maxLength={4} placeholder="2016" aria-invalid={invalid("year")} aria-describedby={describe("year")} {...register("year")} />
          </Field>
          <Field id="language" label="Language" error={errors.language?.message}>
            <div className="relative">
              <select
                id="language"
                className="h-11 w-full appearance-none rounded-lg border border-input bg-card pr-10 pl-4 text-base text-foreground outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
                {...register("language")}
              >
                {LANGUAGES.map((language) => (
                  <option key={language} value={language}>
                    {language}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground" />
            </div>
          </Field>
          <Field id="runtimeMinutes" label="Runtime in minutes (optional)" error={errors.runtimeMinutes?.message}>
            <Input id="runtimeMinutes" inputMode="numeric" maxLength={3} placeholder="120" aria-invalid={invalid("runtimeMinutes")} aria-describedby={describe("runtimeMinutes")} {...register("runtimeMinutes")} />
          </Field>
        </div>
        <Field id="director" label="Director" error={errors.director?.message}>
          <Input id="director" aria-invalid={invalid("director")} aria-describedby={describe("director")} {...register("director")} />
        </Field>
      </Section>

      <Section title="About the film">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">Genres (pick 1 to 5)</span>
          <Controller control={control} name="genres" render={({ field }) => <GenrePicker value={field.value} onChange={field.onChange} />} />
          {errors.genres && (
            <p id="genres-error" role="alert" className="text-sm text-destructive">
              {errors.genres.message}
            </p>
          )}
        </div>
        <Field id="synopsis" label="Synopsis" error={errors.synopsis?.message} hint="Write it in your own words. The recommender reads this text.">
          <textarea id="synopsis" className={textarea} aria-invalid={invalid("synopsis")} aria-describedby={describe("synopsis")} {...register("synopsis")} />
        </Field>
        <Field id="cast" label="Cast (optional, up to 15)" error={errors.cast?.message} hint="Type a name and press Enter.">
          <Controller control={control} name="cast" render={({ field }) => <ChipInput id="cast" values={field.value} onChange={field.onChange} max={15} placeholder="Add a name" />} />
        </Field>
        <Field id="tags" label="Tags (optional, up to 12)" error={errors.tags?.message} hint="Themes and moods such as migration or village life. The recommender uses these too.">
          <Controller control={control} name="tags" render={({ field }) => <ChipInput id="tags" values={field.value} onChange={field.onChange} max={12} lowercase placeholder="Add a tag" />} />
        </Field>
      </Section>

      <Section title="Awards and recognition">
        <Field
          id="accolades"
          label="Awards and recognition (optional)"
          error={errors.accolades?.message}
          hint="One line per award, up to 5. Example: Un Certain Regard Jury Prize, Cannes 2026. Only add what you can check in a reliable source."
        >
          <textarea
            id="accolades"
            className={smallTextarea}
            placeholder={"Nepal's entry for the 96th Academy Awards"}
            aria-invalid={invalid("accolades")}
            aria-describedby={describe("accolades")}
            {...register("accolades")}
          />
        </Field>
      </Section>

      <Section title="Pictures and trailer">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">Poster</span>
          <PosterPicker title={movie?.title ?? ""} currentUrl={movie?.posterUrl} onChange={setPoster} />
        </div>
        <Field id="backdropUrl" label="Wide picture link (optional)" error={errors.backdropUrl?.message} hint="A TMDB image link. It is used behind the film page and on the landing page.">
          <Input id="backdropUrl" inputMode="url" placeholder="https://image.tmdb.org/t/p/w1280/..." aria-invalid={invalid("backdropUrl")} aria-describedby={describe("backdropUrl")} {...register("backdropUrl")} />
        </Field>
        <Field id="trailer" label="Trailer (optional)" error={errors.trailer?.message} hint="Paste the YouTube link. Only the video id is saved.">
          <Input id="trailer" inputMode="url" placeholder="https://www.youtube.com/watch?v=..." aria-invalid={invalid("trailer")} aria-describedby={describe("trailer")} {...register("trailer")} />
        </Field>
        <label className="flex items-start gap-3">
          <input type="checkbox" className="mt-1 size-5 accent-[#C6A66B]" {...register("featured")} />
          <span>
            <span className="block text-sm font-medium">Show on the landing page</span>
            <span className="block text-xs text-muted-foreground">Featured films play in the big picture at the top. Only films with a wide picture are shown there, up to 6.</span>
          </span>
        </label>
      </Section>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : editing ? "Save changes" : "Add film"}
        </Button>
        <Button asChild variant="ghost">
          <Link href={ROUTES.adminFilms}>Cancel</Link>
        </Button>
      </div>
    </form>
  );
}
