"use client";

import { ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Movie } from "@/types/movie";

// Plays a film's trailer with YouTube's own embedded player (youtube-nocookie keeps tracking cookies off
// until the video is played). The player only exists while the dialog is open, so closing it stops the video.
// Some videos do not allow embedding, so a "Watch on YouTube" link is always shown under the player.
export default function TrailerDialog({ movie, onClose }: { movie: Movie | null; onClose: () => void }) {
  const key = movie?.trailerKey;

  return (
    <Dialog open={!!movie && !!key} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-4xl"
        // keep focus on the dialog (not inside the video), so Escape always closes it
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          (event.currentTarget as HTMLElement).focus();
        }}
      >
        {movie && key && (
          <>
            <DialogTitle className="sr-only">{`Trailer: ${movie.title}`}</DialogTitle>
            <DialogDescription className="sr-only">Trailer video from YouTube</DialogDescription>
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${key}?autoplay=1&rel=0`}
                title={`Trailer: ${movie.title}`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="size-full border-0"
              />
            </div>
            <div className="flex items-center justify-between gap-3 px-1 pt-3 text-sm">
              <p className="truncate text-foreground">
                {movie.title} <span className="text-muted-foreground">({movie.year})</span>
              </p>
              <a
                href={`https://www.youtube.com/watch?v=${key}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-gold underline-offset-4 hover:underline"
              >
                Watch on YouTube <ExternalLink className="size-3.5" aria-hidden />
              </a>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
