import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/layout/Logo";
import { getFeaturedMoviesPublic } from "@/lib/api/movie";
import { API_BASE_URL, backdropSrc } from "@/lib/utils";
import type { Movie } from "@/types/movie";

// One of the hero films, picked at random. If the backend is down or no film is featured, the page
// still works and shows the static picture /images/auth-bg.svg instead.
async function pickFilm(): Promise<Movie | null> {
  try {
    const films = (await getFeaturedMoviesPublic()).filter((m) => m.backdropUrl);
    return films.length > 0 ? films[Math.floor(Math.random() * films.length)] : null;
  } catch {
    return null;
  }
}

function BackLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-block py-2 text-sm text-foreground/70 transition-colors hover:text-foreground ${className}`}>
      ← Back to home
    </Link>
  );
}

function Still({ film, sizes }: { film: Movie | null; sizes: string }) {
  if (!film) {
    return <div aria-hidden className="absolute inset-0 bg-[url('/images/auth-bg.svg')] bg-cover bg-center" />;
  }
  return (
    <Image
      src={backdropSrc(film.backdropUrl!)}
      alt=""
      fill
      priority
      quality={85}
      sizes={sizes}
      unoptimized={film.backdropUrl!.startsWith(API_BASE_URL)}
      className="object-cover object-center"
    />
  );
}

// Login and register. Desktop: a film still on the left, the form on a plain dark panel on the right.
// Phone: a slim strip of the film still on top, then the form.
export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  const film = await pickFilm();

  return (
    <div className="auth-theme min-h-screen bg-background lg:grid lg:grid-cols-[1.2fr_1fr]">
      <aside className="relative hidden overflow-hidden lg:block">
        <Still film={film} sizes="55vw" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-background via-background/10 to-background/50" />
        <div aria-hidden className="absolute inset-y-0 right-0 w-1/3 bg-linear-to-l from-background to-transparent" />
        <div className="absolute top-7 left-10 flex flex-col items-start">
          <Logo />
          <BackLink className="mt-6" />
        </div>
        {film && (
          <div className="absolute bottom-12 left-10 max-w-md">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-gold uppercase">Now showing</p>
            <p className="mt-1 font-heading text-3xl text-foreground">{film.title}</p>
            <p className="mt-1 text-sm text-foreground/70">
              {film.year} · {film.genres.slice(0, 2).join(", ")}
            </p>
          </div>
        )}
      </aside>

      <div className="flex min-h-screen flex-col">
        <div className="relative h-40 shrink-0 overflow-hidden lg:hidden">
          <Still film={film} sizes="100vw" />
          <div aria-hidden className="absolute inset-0 bg-linear-to-b from-background/40 to-background" />
          <div className="absolute bottom-3 left-6 flex flex-col items-start">
            <Logo />
            <BackLink className="mt-3" />
          </div>
        </div>
        <main className="flex flex-1 items-center justify-center px-6 py-8 sm:px-10">
          <div className="w-full max-w-sm">{children}</div>
        </main>
      </div>
    </div>
  );
}
