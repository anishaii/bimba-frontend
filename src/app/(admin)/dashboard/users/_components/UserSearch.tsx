"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

// Search box for the Users page. It searches while typing, a moment after the last key.
export default function UserSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlSearch = searchParams.get("search") ?? "";
  const [text, setText] = useState(urlSearch);

  useEffect(() => {
    if (text.trim() === urlSearch) return;
    const timer = setTimeout(() => {
      const query = text.trim() ? `?search=${encodeURIComponent(text.trim())}` : "";
      router.replace(`${pathname}${query}`);
    }, 400);
    return () => clearTimeout(timer);
  }, [text, urlSearch, pathname, router]);

  return (
    <label className="relative block max-w-md">
      <span className="sr-only">Search users by name or email</span>
      <Search aria-hidden className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Search by name or email"
        className="h-11 w-full rounded-full border border-border bg-card pr-4 pl-11 text-sm text-foreground transition-colors outline-none hover:border-white/25 focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40"
      />
    </label>
  );
}
