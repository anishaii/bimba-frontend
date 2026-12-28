import FilmSection from "@/components/landing/FilmSection";
import Hero from "@/components/landing/Hero";
import PatternDivider from "@/components/landing/PatternDivider";
import { getAllMoviesPublic, getFeaturedMoviesPublic, getMoviesPublic } from "@/lib/api/movie";
import { hasAccolades, pickAcclaimed, pickHiddenGems } from "@/lib/discovery";
import type { Movie } from "@/types/movie";

// The hidden gems change every day, so this page is built on each request.
export const dynamic = "force-dynamic";

async function loadFilms(): Promise<{ acclaimed: Movie[]; gems: Movie[]; classics: Movie[]; failed: boolean }> {
  try {
    const [all, oldest] = await Promise.all([getAllMoviesPublic(), getMoviesPublic({ sort: "oldest", limit: 6 })]);
    const acclaimed = pickAcclaimed(all, 6);
    // a film that is already in the acclaimed row is not repeated in the gems row
    const gems = pickHiddenGems(all.filter((m) => !hasAccolades(m)), 6);
    return { acclaimed, gems, classics: oldest.data, failed: false };
  } catch {
    return { acclaimed: [], gems: [], classics: [], failed: true };
  }
}

// If this fails the hero still works: it falls back to the static picture.
async function loadHeroFilms(): Promise<Movie[]> {
  try {
    return await getFeaturedMoviesPublic();
  } catch {
    return [];
  }
}

export default async function LandingPage() {
  const [{ acclaimed, gems, classics, failed }, heroFilms] = await Promise.all([loadFilms(), loadHeroFilms()]);

  return (
    <>
      <Hero movies={heroFilms} />
      <PatternDivider />

      {failed ? (
        <p className="mx-auto max-w-7xl px-4 py-16 text-center text-muted-foreground sm:px-6">
          Films could not be loaded right now. Please check that the Bimba server is running and refresh the page.
        </p>
      ) : (
        <>
          <FilmSection title="Critically acclaimed" movies={acclaimed} />
          <FilmSection title="Hidden gems of Nepali cinema" movies={gems} />
          <FilmSection title="The classics" movies={classics} />
        </>
      )}
    </>
  );
}
