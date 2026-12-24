"use client";

import { useState } from "react";
import Image from "next/image";
import { avatarSrc, cn } from "@/lib/utils";

interface AvatarProps {
  username: string;
  imageUrl?: string | null;
  // size and text size, e.g. "size-11 text-base"
  className?: string;
}

// The profile picture, or the first letter of the username when there is none (or it cannot load).
export default function Avatar({ username, imageUrl, className }: AvatarProps) {
  const src = avatarSrc(imageUrl);
  const [failed, setFailed] = useState<string | null>(null);
  const showImage = !!src && failed !== src;

  return (
    <span className={cn("relative flex shrink-0 items-center justify-center overflow-hidden rounded-full", className)}>
      {showImage ? (
        <Image
          src={src}
          alt=""
          fill
          sizes="96px"
          // uploads come from the backend, which Next's image optimiser cannot fetch
          unoptimized
          onError={() => setFailed(src)}
          className="object-cover"
        />
      ) : (
        <span aria-hidden>{username.charAt(0).toUpperCase()}</span>
      )}
    </span>
  );
}
