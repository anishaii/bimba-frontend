import Link from "next/link";
import type { User } from "@/types/user";
import AvatarEditor from "./AvatarEditor";

export interface ProfileCounts {
  watched: number | null;
  liked: number | null;
  watchlist: number | null;
}

const joinedLabel = (createdAt?: string) => {
  if (!createdAt) return null;
  const date = new Date(createdAt);
  return Number.isNaN(date.getTime()) ? null : date.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
};

// Initial, name, join date and the three counts (each links to its list in the Library).
export default function ProfileHeader({ user, counts }: { user: User; counts: ProfileCounts }) {
  const joined = joinedLabel(user.createdAt);
  const stats = [
    { label: "Watched", value: counts.watched, href: "/library?tab=watched" },
    { label: "Liked", value: counts.liked, href: "/library?tab=liked" },
    { label: "Watchlist", value: counts.watchlist, href: "/library" },
  ];

  return (
    <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4 sm:gap-5">
        <AvatarEditor username={user.username} imageUrl={user.imageUrl} />
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Your profile</p>
          <h1 className="mt-1 truncate text-3xl sm:text-4xl">{user.username}</h1>
          <p className="mt-1 truncate text-sm text-muted-foreground">
            {user.email}
            {joined && <span> · Member since {joined}</span>}
          </p>
        </div>
      </div>

      <dl className="flex gap-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="min-w-24 flex-1 rounded-xl border border-border bg-card px-4 py-3 text-center transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:flex-none"
          >
            <dd className="font-heading text-2xl">{stat.value ?? "-"}</dd>
            <dt className="text-xs text-muted-foreground">{stat.label}</dt>
          </Link>
        ))}
      </dl>
    </header>
  );
}
