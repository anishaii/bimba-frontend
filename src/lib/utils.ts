import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5000";

// TMDB posters are full https links. Posters uploaded by an admin are stored by the
// backend as "/uploads/posters/..." so the API address has to be put in front of them.
export function posterSrc(posterUrl?: string | null): string | null {
  if (!posterUrl) return null;
  return posterUrl.startsWith("/") ? `${API_BASE_URL}${posterUrl}` : posterUrl;
}

// Profile pictures are uploaded files ("/uploads/avatars/..."), so the API address goes in front of them.
// Anything else stored in imageUrl is ignored, so a profile can never show a picture from a random website.
export function avatarSrc(imageUrl?: string | null): string | null {
  return imageUrl && imageUrl.startsWith("/uploads/avatars/") ? `${API_BASE_URL}${imageUrl}` : null;
}

// TMDB backdrops are saved with the 1280px size in their link. The hero is much wider than that on big or
// sharp screens, so it asks TMDB for the full-size picture instead (the link in the database stays as it is).
export function backdropSrc(backdropUrl: string): string {
  return backdropUrl.replace("/t/p/w1280/", "/t/p/original/");
}

// 112 minutes -> "1h 52m"
export function formatRuntime(minutes?: number): string | null {
  if (!minutes || minutes <= 0) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h${m ? ` ${m}m` : ""}` : `${m}m`;
}
