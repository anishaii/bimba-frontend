"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink } from "lucide-react";
import Logo from "@/components/layout/Logo";
import UserMenu from "@/components/layout/UserMenu";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

const TABS = [
  { label: "Overview", href: ROUTES.dashboard, exact: true },
  { label: "Films", href: ROUTES.adminFilms, exact: false },
  { label: "Users", href: ROUTES.adminUsers, exact: false },
];

// Top bar of the admin pages: logo, two tabs, a link back to the site and the account menu.
export default function AdminHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="rounded-full border border-gold/40 bg-gold/10 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-gold">Admin</span>
        </div>
        <nav aria-label="Admin" className="ml-2 hidden items-center gap-1 sm:flex">
          {TABS.map((tab) => (
            <Tab key={tab.href} {...tab} pathname={pathname} />
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link href={ROUTES.explore} className="hidden items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground sm:flex">
            View site <ExternalLink className="size-3.5" aria-hidden />
          </Link>
          <UserMenu />
        </div>
      </div>
      {/* phones: the tabs get their own row */}
      <nav aria-label="Admin" className="mx-auto flex max-w-6xl gap-1 px-4 pb-2 sm:hidden">
        {TABS.map((tab) => (
          <Tab key={tab.href} {...tab} pathname={pathname} />
        ))}
      </nav>
    </header>
  );
}

function Tab({ label, href, exact, pathname }: { label: string; href: string; exact: boolean; pathname: string }) {
  const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        active ? "bg-gold/15 text-gold" : "text-muted-foreground hover:bg-accent hover:text-foreground",
      )}
    >
      {label}
    </Link>
  );
}
