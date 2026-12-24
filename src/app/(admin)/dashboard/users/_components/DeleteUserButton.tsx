"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { handleDeleteUser } from "@/lib/actions/admin-user-action";

interface DeleteUserButtonProps {
  id: string;
  username: string;
  email: string;
  // how many films the user has touched, so the admin sees what will be lost
  activityCount: number;
}

// Trash button with a confirmation. Deleting an account removes everything the user did, for good.
export default function DeleteUserButton({ id, username, email, activityCount }: DeleteUserButtonProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const remove = async () => {
    setBusy(true);
    try {
      const result = await handleDeleteUser(id);
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      toast.success(`Deleted ${username}`);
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
        aria-label={`Delete ${username}`}
        className="flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/15 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <Trash2 className="size-4" />
      </button>
      <Dialog open={open} onOpenChange={(next) => !busy && setOpen(next)}>
        <DialogContent className="max-w-md p-6">
          <DialogTitle className="text-xl">Delete this account?</DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted-foreground">
            <strong className="text-foreground">{username}</strong> ({email}) will be removed for good, with their profile picture
            {activityCount > 0 ? ` and the ${activityCount} ${activityCount === 1 ? "film" : "films"} they rated, liked, saved or logged` : ""}. This cannot be undone.
          </DialogDescription>
          <div className="mt-6 flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setOpen(false)} disabled={busy}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={remove} disabled={busy}>
              {busy ? "Deleting…" : "Delete account"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
