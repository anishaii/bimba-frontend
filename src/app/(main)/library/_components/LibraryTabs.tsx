import Link from "next/link";
import { cn } from "@/lib/utils";

export type LibraryTab = "watchlist" | "watched" | "liked" | "rated";

export const TABS: { id: LibraryTab; label: string }[] = [
  { id: "watchlist", label: "Watchlist" },
  { id: "watched", label: "Watched" },
  { id: "liked", label: "Liked" },
  { id: "rated", label: "Rated" },
];

// Three links (not buttons), so each list has its own address and the back button works.
export default function LibraryTabs({ active, counts }: { active: LibraryTab; counts: Record<LibraryTab, number | null> }) {
  return (
    <nav aria-label="Your films" className="flex gap-2 overflow-x-auto pb-1">
      {TABS.map((tab) => {
        const isActive = tab.id === active;
        return (
          <Link
            key={tab.id}
            href={tab.id === "watchlist" ? "/library" : `/library?tab=${tab.id}`}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm sm:px-5 font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              isActive ? "border-gold bg-gold/15 text-gold" : "border-border text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {tab.label}
            {counts[tab.id] !== null && (
              <span className={cn("rounded-full px-2 py-0.5 text-xs", isActive ? "bg-gold/20" : "bg-white/10")}>{counts[tab.id]}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
