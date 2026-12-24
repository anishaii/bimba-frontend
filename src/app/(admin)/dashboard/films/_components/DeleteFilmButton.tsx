"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { handleDeleteMovie } from "@/lib/actions/admin-movie-action";

// Trash button with a confirmation, because a deleted film (and everyone's rating of it) cannot be brought back.
export default function DeleteFilmButton({ id, title }: { id: string; title: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const remove = async () => {
    setBusy(true);
    try {
      const result = await handleDeleteMovie(id);
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      toast.success(`Deleted ${title}`);
      setOpen(false);
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Delete ${title}`}
        className="flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/15 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <Trash2 className="size-4" />
      </button>
      <Dialog open={open} onOpenChange={(next) => !busy && setOpen(next)}>
        <DialogContent className="max-w-md p-6">
          <DialogTitle className="text-xl">Delete this film?</DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted-foreground">
            <strong className="text-foreground">{title}</strong> will be removed for good, together with every user&apos;s watchlist, like, rating and log entry for it.
          </DialogDescription>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setOpen(false)} disabled={busy}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={remove} disabled={busy}>
              {busy ? "Deleting…" : "Delete film"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
