import type { Metadata } from "next";
import FilmSection from "@/components/landing/FilmSection";
import { getFavourites, whoami } from "@/lib/api/auth";
import { getMine } from "@/lib/api/interaction";
import LogButton from "@/components/log/LogButton";
import { getUserData } from "@/lib/cookies";
import type { Movie } from "@/types/movie";
import FavouriteFilms from "./_components/FavouriteFilms";
import GenreSettings from "./_components/GenreSettings";
import PasswordForm from "./_components/PasswordForm";
import ProfileHeader from "./_components/ProfileHeader";
import UsernameForm from "./_components/UsernameForm";

export const metadata: Metadata = { title: "Your profile · Bimba" };

// Personal, so this page is built on each request.
export const dynamic = "force-dynamic";

const ROW = 6;

async function safe<T>(promise: Promise<T>): Promise<T | null> {
  try {
    return await promise;
  } catch {
    return null;
  }
}

function SettingsCard({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-border bg-card p-5 sm:p-6 ${className ?? ""}`}>
      <h3 className="mb-4 text-xl">{title}</h3>
      {children}
    </section>
  );
}

export default async function ProfilePage() {
  const [me, favourites, watchlist, liked, watched] = await Promise.all([
    safe(whoami().then((r) => r.data)),
    safe(getFavourites().then((r) => r.data)),
    safe(getMine("watchlist", { limit: 1 })),
    safe(getMine("liked", { limit: 1 })),
    safe(getMine("watched", { limit: ROW })),
  ]);
  const user = me ?? (await getUserData());

  if (!user) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-20 text-center text-muted-foreground sm:px-6">
        Your profile could not be loaded right now. Please check that the Bimba server is running and refresh the page.
      </main>
    );
  }

  const movies = (response: { data: Movie[] } | null) => response?.data ?? [];

  return (
    <main className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6">
      <ProfileHeader
        user={user}
        counts={{
          watched: watched?.meta?.total ?? null,
          liked: liked?.meta?.total ?? null,
          watchlist: watchlist?.meta?.total ?? null,
        }}
      />

      {favourites ? (
        <FavouriteFilms initial={favourites} />
      ) : (
        <p className="mt-12 text-muted-foreground">Your favourite films could not be loaded right now.</p>
      )}

      <div className="mt-4">
        <FilmSection
          title="Recently watched"
          movies={movies(watched)}
          href="/library?tab=watched"
          linkLabel="See everything you watched"
          showRating
          className="pt-8 pb-0 px-0! sm:px-0!"
        />
        {movies(watched).length === 0 && (
          <div className="mt-10 flex flex-col items-start gap-4">
            <p className="text-muted-foreground">Log the Nepali films you watch and they will show up here.</p>
            <LogButton />
          </div>
        )}
      </div>

      <section aria-labelledby="settings-title" className="mt-16">
        <h2 id="settings-title" className="text-2xl sm:text-3xl">
          Settings
        </h2>
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-2">
          <SettingsCard title="Your genres" className="lg:col-span-2">
            <GenreSettings saved={user.preferredGenres} />
          </SettingsCard>
          <SettingsCard title="Username">
            <UsernameForm username={user.username} />
          </SettingsCard>
          <SettingsCard title="Password">
            <PasswordForm />
          </SettingsCard>
        </div>
      </section>
    </main>
  );
}
