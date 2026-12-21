import Image from "next/image";
import { API_BASE_URL, cn, posterSrc } from "@/lib/utils";

interface PosterImageProps {
  posterUrl?: string | null;
  title: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

// Fills its parent (which must be `relative` and have an aspect ratio).
// Shows a title card when the film has no poster.
export default function PosterImage({ posterUrl, title, className, sizes, priority }: PosterImageProps) {
  const src = posterSrc(posterUrl);

  if (!src) {
    return (
      <div className={cn("absolute inset-0 flex items-end bg-secondary p-4", className)}>
        <span className="font-heading text-lg leading-tight text-foreground/80">{title}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={`Poster of ${title}`}
      fill
      sizes={sizes ?? "(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 46vw"}
      priority={priority}
      // uploads come from the local backend, which Next's image optimiser cannot fetch
      unoptimized={src.startsWith(API_BASE_URL)}
      className={cn("object-cover", className)}
    />
  );
}
