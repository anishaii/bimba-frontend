"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import PosterImage from "@/components/PosterImage";
import StarRating from "@/components/StarRating";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { handleSetInteraction } from "@/lib/actions/interaction-action";
import { cn } from "@/lib/utils";
import type { Movie } from "@/types/movie";

// today as YYYY-MM-DD in the person's own time zone
const todayLocal = () => new Date().toLocaleDateString("en-CA");

interface LogFormProps {
  movie: Movie;
  // shown when the Log window was opened from the navbar, so another film can be picked
  onChangeFilm?: () => void;
  onDone: () => void;
}

// Step two of the Log window: stars, heart and the day, then Save.
export default function LogForm({ movie, onChangeFilm, onDone }: LogFormProps) {
  const router = useRouter();
  const before = movie.userState;
  const alreadyLogged = !!before?.watched;
  const [rating, setRating] = useState<number | null>(before?.rating ?? null);
  const [liked, setLiked] = useState(before?.liked ?? false);
  const [date, setDate] = useState(before?.watchedAt ? before.watchedAt.slice(0, 10) : todayLocal());
  const [saving, setSaving] = useState<"save" | "remove" | null>(null);

  const finish = (message: string) => {
    toast.success(message);
    onDone();
    router.refresh(); // profile, library and film page pick up the change
  };

  const save = async () => {
    setSaving("save");
    try {
      const result = await handleSetInteraction(movie._id, {
        watched: true,
        watchedAt: date || todayLocal(),
        liked,
        rating,
      });
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      finish(alreadyLogged ? `Updated ${movie.title}` : `Logged ${movie.title}`);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSaving(null);
    }
  };

  // taking a film out of the log also clears its stars, because a rated film counts as watched
  const remove = async () => {
    setSaving("remove");
    try {
      const result = await handleSetInteraction(movie._id, { watched: false, rating: null });
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      finish(`Removed ${movie.title} from your log`);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSaving(null);
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="relative aspect-2/3 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-secondary">
          <PosterImage posterUrl={movie.posterUrl} title={movie.title} sizes="64px" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-heading text-xl">{movie.title}</p>
          <p className="text-sm text-muted-foreground">
            {movie.year} · {movie.genres.slice(0, 2).join(", ")}
          </p>
          {onChangeFilm && (
            <button
              type="button"
              onClick={onChangeFilm}
              className="mt-1 text-sm font-medium text-gold underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              Choose a different film
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-5">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-gold uppercase">Your rating</p>
          <StarRating value={rating} onChange={setRating} disabled={saving !== null} />
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="watched-on">Watched on</Label>
            <Input
              id="watched-on"
              type="date"
              value={date}
              max={todayLocal()}
              onChange={(e) => setDate(e.target.value)}
              className="w-44 scheme-dark"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => setLiked((v) => !v)}
            aria-pressed={liked}
            className="h-11"
          >
            <Heart className={cn(liked && "fill-destructive text-destructive")} />
            {liked ? "Liked" : "Like"}
          </Button>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        {alreadyLogged ? (
          <Button type="button" variant="ghost" onClick={remove} disabled={saving !== null} className="text-muted-foreground">
            {saving === "remove" ? "Removing…" : "Remove from log"}
          </Button>
        ) : (
          <span />
        )}
        <Button type="button" size="lg" onClick={save} disabled={saving !== null} className="min-w-36">
          {saving === "save" ? "Saving…" : alreadyLogged ? "Save changes" : "Save to log"}
        </Button>
      </div>
    </div>
  );
}
