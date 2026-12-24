import type { Metadata } from "next";
import AboutCta from "./_components/AboutCta";

export const metadata: Metadata = {
  title: "About · Bimba",
  description: "Bimba helps you find Nepali films that match your taste, from celebrated classics to overlooked gems.",
};

const STEPS = [
  {
    title: "Tell Bimba what you like",
    text: "Pick three favourite genres, then heart films, save them for later, give them stars or log what you watched.",
  },
  {
    title: "Bimba compares films",
    text: "Every film is described by its genres, themes, director, cast, story and title. Films that share more of these count as more alike.",
  },
  {
    title: "You get suggestions with a reason",
    text: "Each recommendation says why it was picked, for example that it is close to a film you rated highly.",
  },
];

const FEATURES = [
  ["Discover", "Your own recommendations, new releases and picks by mood."],
  ["Explore", "Search every film and filter by genre, year, language, cast or director."],
  ["Library", "Your watchlist, watched films, hearts and ratings in one place."],
  ["Log", "Note a film you watched, with a date, a rating and a heart."],
  ["Profile", "Your four favourite films, your recent activity and your settings."],
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl">{title}</h2>
      <div className="mt-4 flex flex-col gap-4 text-muted-foreground">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-4xl">About Bimba</h1>
      <p className="mt-2 font-devanagari text-lg text-muted-foreground" lang="ne">
        बिम्ब
      </p>
      <p className="mt-6 text-lg text-foreground/90">
        Bimba is a film discovery platform for Nepali cinema. It helps you find films you will enjoy, whatever the time of year, based on what you actually like.
      </p>

      <Section title="Why Bimba exists">
        <p>
          Nepal makes many beautiful films, but most people only go looking for them at festival time, around Dashain and Tihar. Independent films and documentaries often get missed completely, because the big releases take all the attention.
        </p>
        <p>
          Bimba is built to change that. It puts every film on the same page, and suggests films by taste, not by how much noise they made.
        </p>
      </Section>

      <section className="mt-14">
        <h2 className="text-2xl">How the recommendations work</h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-xl border border-border bg-card/60 p-5">
              <span className="flex size-8 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-sm font-semibold text-gold">{index + 1}</span>
              <h3 className="mt-3 font-sans text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-col gap-4 text-muted-foreground">
          <p>
            Your actions count in different ways. A heart counts a lot, a saved film counts a little, and stars pull your suggestions towards films you rated above three and away from films you rated below three. The genres you pick when you join give you a first set of suggestions, and your own activity takes over as it builds up.
          </p>
          <p>
            Suggestions come from your own activity and from the films themselves, not from what other people watch. Films you have already rated, saved or logged are never suggested again.
          </p>
        </div>
      </section>

      <Section title="What you can do">
        <ul className="grid gap-3 sm:grid-cols-2">
          {FEATURES.map(([name, text]) => (
            <li key={name} className="rounded-xl border border-border bg-card/60 p-4">
              <p className="font-semibold text-foreground">{name}</p>
              <p className="mt-1 text-sm">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="About the project">
        <p>
          Bimba is an individual project for the ST6001CEM module at Softwarica College of IT &amp; E-Commerce, in collaboration with Coventry University.
        </p>
      </Section>

      <div className="mt-12">
        <AboutCta />
      </div>

      <p className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
        Film information and posters are provided by TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>
    </main>
  );
}
