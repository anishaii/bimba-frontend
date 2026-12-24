"use client";

import { useEffect, useRef, useState } from "react";
import { ImagePlus } from "lucide-react";
import PosterImage from "@/components/PosterImage";
import { Button } from "@/components/ui/button";

const MAX_PICK_BYTES = 15 * 1024 * 1024;

interface PosterPickerProps {
  title: string;
  currentUrl?: string;
  onChange: (file: File | null) => void;
}

// Shows the poster (the saved one, or the new picture the admin just chose) and a button to pick another.
// The chosen picture is only handed to the form; it is shrunk and uploaded when the film is saved.
export default function PosterPicker({ title, currentUrl, onChange }: PosterPickerProps) {
  const input = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string>();
  const previewRef = useRef<string | null>(null);

  // give the temporary preview address back when the page is left
  useEffect(() => () => {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
  }, []);

  const choose = (file: File | null) => {
    setError(undefined);
    if (file && !file.type.startsWith("image/")) return setError("Please choose an image file.");
    if (file && file.size > MAX_PICK_BYTES) return setError("That picture is too large. Choose one under 15 MB.");
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = file ? URL.createObjectURL(file) : null;
    setPreview(previewRef.current);
    onChange(file);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[2/3] w-full max-w-[200px] overflow-hidden rounded-lg border border-border bg-secondary">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="New poster preview" className="absolute inset-0 size-full object-cover" />
        ) : currentUrl ? (
          <PosterImage posterUrl={currentUrl} title={title || "Film"} sizes="200px" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-sm text-muted-foreground">
            <ImagePlus className="size-6" aria-hidden />
            No poster yet
          </div>
        )}
      </div>
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        tabIndex={-1}
        aria-label="Poster image"
        onChange={(event) => {
          choose(event.target.files?.[0] ?? null);
          event.target.value = ""; // choosing the same file again must still count
        }}
      />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => input.current?.click()}>
          {currentUrl || preview ? "Choose another" : "Choose a poster"}
        </Button>
        {preview && (
          <Button type="button" variant="ghost" size="sm" onClick={() => choose(null)}>
            Undo
          </Button>
        )}
      </div>
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : (
        <p className="text-xs text-muted-foreground">JPEG, PNG or WebP. It is shrunk automatically before it is uploaded.</p>
      )}
    </div>
  );
}
