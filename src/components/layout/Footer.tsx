"use client";

import Link from "next/link";
import Logo from "@/components/layout/Logo";
import { useAuth } from "@/lib/context/AuthContext";
import { ROUTES } from "@/lib/routes";

// Optional: set NEXT_PUBLIC_CONTACT_EMAIL in .env.local to show a Contact link.
const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";

export default function Footer() {
  // visitors see Sign in / Create account; logged-in users see links to their own pages instead.
  // (useAuth, not a server cookie read, because Next.js can reuse an old server-rendered footer after login)
  const { user } = useAuth();
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-muted-foreground">Discover Nepali cinema.</p>
          </div>

          <nav aria-label="Explore">
            <h2 className="font-sans text-sm font-semibold text-foreground">Explore</h2>
            <ul className="mt-3 flex flex-col gap-2">
              <li><Link href={ROUTES.explore} className={linkClass}>Explore films</Link></li>
              <li><Link href={ROUTES.collections} className={linkClass}>Collections</Link></li>
              {user ? (
                <>
                  <li><Link href={ROUTES.discover} className={linkClass}>Discover</Link></li>
                  <li><Link href={ROUTES.watchlist} className={linkClass}>Watchlist</Link></li>
                </>
              ) : (
                <>
                  <li><Link href={ROUTES.login} className={linkClass}>Sign in</Link></li>
                  <li><Link href={ROUTES.register} className={linkClass}>Create account</Link></li>
                </>
              )}
            </ul>
          </nav>

          <nav aria-label="About">
            <h2 className="font-sans text-sm font-semibold text-foreground">About</h2>
            <ul className="mt-3 flex flex-col gap-2">
              <li><Link href="/about" className={linkClass}>About Bimba</Link></li>
              {CONTACT_EMAIL && (
                <li><a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>Contact</a></li>
              )}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
          <p>© {new Date().getFullYear()} Bimba</p>
        </div>
      </div>
    </footer>
  );
}
