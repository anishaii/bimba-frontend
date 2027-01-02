import type { Metadata } from "next";
import { getStats } from "@/lib/api/admin/stats";
import type { Genre } from "@/lib/constants";
import { GENRE_COLOR } from "@/lib/genre-style";
import type { AdminStats, RankedFilm } from "@/types/stats";
import BarList from "./_components/BarList";
import ChartCard from "./_components/ChartCard";
import SignupChart from "./_components/SignupChart";
import StatTile from "./_components/StatTile";

export const metadata: Metadata = { title: "Admin · Bimba" };
export const dynamic = "force-dynamic";

// One colour per language, so the language chart is not one flat colour (the genre chart uses the genre colours from the rest of the site).
const LANGUAGE_COLOR: Record<string, string> = {
  Nepali: "#F08A4B",
  Newari: "#E879C6",
  Maithili: "#E3B04B",
  Bhojpuri: "#9BD05A",
  Tamang: "#5FB8B8",
  Tharu: "#6CC4A1",
  Limbu: "#A58BF5",
  Rai: "#7FB2E5",
  Gurung: "#F2A97E",
  Magar: "#C9707A",
  Hindi: "#F5D547",
  English: "#6F8FE8",
  Other: "#8FA3B8",
};
const FALLBACK_COLOR = "#9DB0A6";

const filmBars = (films: RankedFilm[]) => films.map((film) => ({ label: film.title, note: String(film.year), value: film.count }));

// Read-only numbers for the researcher. Counts only: no names or emails, and admin accounts are not counted.
export default async function AdminOverviewPage() {
  let stats: AdminStats | null = null;
  try {
    stats = (await getStats()).data;
  } catch {
    stats = null;
  }

  return (
    <div>
      <h1 className="text-3xl">Overview</h1>
      <p className="mt-1 text-sm text-muted-foreground">Counts for the student test. Admin accounts are not included.</p>

      {!stats ? (
        <p role="alert" className="mt-10 rounded-xl border border-border p-6 text-center text-muted-foreground">
          The numbers could not be loaded. Is the backend running? (The free server can take up to a minute to wake up.)
        </p>
      ) : (
        <Overview stats={stats} />
      )}
    </div>
  );
}

function Overview({ stats }: { stats: AdminStats }) {
  const { totals } = stats;
  const ratedShare = totals.films > 0 ? Math.round((totals.filmsWithRatings / totals.films) * 100) : 0;

  return (
    <>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Testers" color="#6F8FE8" value={`${totals.testers} / ${totals.testerTarget}`} note={`${totals.testersWhoActed} have rated, liked, saved or logged a film`} />
        <StatTile label="Ratings" color="#F0708F" value={totals.ratings} note="from testers" />
        <StatTile label="Avg ratings per tester" color="#F08A4B" value={totals.avgRatingsPerTester} note="all testers, including those with none" />
        <StatTile label="Films" color="#5FB8B8" value={totals.films} note={`${totals.filmsWithRatings} rated at least once (${ratedShare}%), ${totals.filmsWithoutRatings} never rated`} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <ChartCard title="Most rated films" description="Films with the most ratings from testers.">
          <BarList color="#E3B04B" items={filmBars(stats.mostRated)} empty="No ratings yet." />
        </ChartCard>
        <ChartCard title="Most saved films" description="Films on the most watchlists.">
          <BarList color="#F0708F" items={filmBars(stats.mostSaved)} empty="No saved films yet." />
        </ChartCard>

        <ChartCard
          title="Do a few films get most of the ratings?"
          description={`Share of all ${totals.ratings} ratings held by the most-rated films. A high share for a small number of films means attention is concentrated.`}
        >
          <BarList
            items={stats.concentration.map((step) => ({ label: step.top === 1 ? "Top 1 film" : `Top ${step.top} films`, value: step.percent, note: `${step.ratings} of ${totals.ratings}` }))}
            max={100}
            color="#F08A4B"
            unit="%"
            empty="No ratings yet."
          />
        </ChartCard>
        <ChartCard title="New sign-ups per day" description={`Tester accounts created in the last ${stats.signupsPerDay.length} days (Nepal time).`}>
          <SignupChart days={stats.signupsPerDay} color="#6F8FE8" />
        </ChartCard>

        <ChartCard title="Catalogue by language" description={`How the ${totals.films} films split by language. A film has one language.`}>
          <BarList items={stats.byLanguage.map((row) => ({ label: row.label, value: row.count, note: `${Math.round((row.count / Math.max(totals.films, 1)) * 100)}%`, color: LANGUAGE_COLOR[row.label] ?? FALLBACK_COLOR }))} empty="No films yet." />
        </ChartCard>
        <ChartCard title="Catalogue by genre" description="A film with two genres counts once in each, so these add up to more than the film total.">
          <BarList items={stats.byGenre.map((row) => ({ label: row.label, value: row.count, color: GENRE_COLOR[row.label as Genre] ?? FALLBACK_COLOR }))} empty="No films yet." />
        </ChartCard>
      </div>
    </>
  );
}
