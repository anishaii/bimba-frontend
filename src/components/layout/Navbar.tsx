"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import Logo from "@/components/layout/Logo";
import SignInButton from "@/components/layout/SignInButton";
import UserMenu from "@/components/layout/UserMenu";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/context/AuthContext";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: ROUTES.discover, label: "Discover" },
  { href: ROUTES.explore, label: "Explore" },
  { href: ROUTES.collections, label: "Collections" },
  { href: ROUTES.watchlist, label: "Watchlist" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { user, isAdmin, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        {/* desktop links */}
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "border-b-2 border-transparent py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                isActive(link.href) && "border-primary text-primary hover:text-primary",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="icon" aria-label="Search films">
            <Link href={ROUTES.explore}>
              <Search />
            </Link>
          </Button>

          {/* desktop account area: avatar dropdown when logged in */}
          <div className="hidden md:block">{loading ? null : user ? <UserMenu /> : <SignInButton />}</div>

          {/* mobile menu button */}
          <Button
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* mobile panel */}
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-border bg-background md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-2 sm:px-6">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "flex h-12 items-center border-b border-border/60 text-base text-muted-foreground",
                  isActive(link.href) && "text-primary",
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 py-4">
              {loading ? null : user ? (
                <>
                  <Button asChild variant="ghost" onClick={() => setOpen(false)}>
                    <Link href={ROUTES.profile}>{user.username}</Link>
                  </Button>
                  {isAdmin && (
                    <Button asChild variant="ghost" onClick={() => setOpen(false)}>
                      <Link href={ROUTES.dashboard}>Admin dashboard</Link>
                    </Button>
                  )}
                  <Button variant="outline" onClick={logout}>
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <SignInButton className="h-11 bg-primary text-primary-foreground hover:bg-primary/90" onClick={() => setOpen(false)} />
                  <Button asChild variant="outline" onClick={() => setOpen(false)}>
                    <Link href={ROUTES.register}>Create account</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
