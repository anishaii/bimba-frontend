import type { Metadata } from "next";

export const metadata: Metadata = { title: "About · Bimba" };

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl">About Bimba</h1>
      <p className="mt-2 font-devanagari text-lg text-muted-foreground" lang="ne">
        बिम्ब
      </p>
      <div className="mt-8 flex flex-col gap-5 text-muted-foreground">
        <p>
          Nepal makes many beautiful films, but most people only go looking for them at festival time, around Dashain
          and Tihar. Bimba is a film discovery platform that helps you find Nepali films outside those weeks, based on
          what you actually like.
        </p>
        <p>
          Pick your favourite genres, rate and save films, and Bimba suggests what to watch next and tells you why. The
          suggestions compare films by their genres, themes, directors, cast, titles and stories.
        </p>
        <p>
          Bimba is an individual project for the ST6001CEM module at Softwarica College of IT &amp; E-Commerce, in
          collaboration with Coventry University.
        </p>
        <p className="text-sm">
          Film information and posters are provided by TMDB. This product uses the TMDB API but is not endorsed or
          certified by TMDB.
        </p>
      </div>
    </main>
  );
}
