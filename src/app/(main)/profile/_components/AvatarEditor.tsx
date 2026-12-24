"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, ImageUp, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import Avatar from "@/components/Avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { handleRemoveAvatar, handleUploadAvatar } from "@/lib/actions/profile-action";
import { useAuth } from "@/lib/context/AuthContext";
import { squareJpeg } from "@/lib/image";
import { avatarSrc } from "@/lib/utils";

const MAX_PICK_BYTES = 15 * 1024 * 1024; // a big phone photo is fine, it is shrunk before it is sent

// The round picture on the profile. Tap it for "Upload a photo" and "Remove photo".
export default function AvatarEditor({ username, imageUrl }: { username: string; imageUrl?: string }) {
  const router = useRouter();
  const { user, setUser } = useAuth();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  // the logged-in user from the context is the freshest copy; the props are what the server rendered
  const currentImage = user ? user.imageUrl : imageUrl;
  const hasPicture = !!avatarSrc(currentImage);

  const finish = (message: string, updated: NonNullable<typeof user>) => {
    setUser(updated); // the navbar picture follows
    toast.success(message);
    router.refresh();
  };

  const onPick = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = ""; // so the same file can be chosen again later
    if (!file) return;
    if (!file.type.startsWith("image/")) return void toast.error("Please choose an image file.");
    if (file.size > MAX_PICK_BYTES) return void toast.error("That picture is too big. Choose one under 15 MB.");

    setBusy(true);
    try {
      let blob: Blob;
      try {
        blob = await squareJpeg(file);
      } catch {
        toast.error("Could not read that picture. Try a JPEG or PNG.");
        return;
      }
      const form = new FormData();
      form.append("avatar", blob, "avatar.jpg");
      const result = await handleUploadAvatar(form);
      if (!result.success || !result.data) return void toast.error(result.message);
      finish("Profile picture updated", result.data);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      const result = await handleRemoveAvatar();
      if (!result.success || !result.data) return void toast.error(result.message);
      finish("Profile picture removed", result.data);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" onChange={onPick} className="sr-only" tabIndex={-1} aria-hidden />
      <DropdownMenu>
        <DropdownMenuTrigger
          disabled={busy}
          aria-label="Change profile picture"
          className="group relative size-20 shrink-0 rounded-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:size-24"
        >
          <Avatar
            username={username}
            imageUrl={currentImage}
            className="size-full bg-gold/15 font-heading text-4xl text-gold ring-1 ring-gold/40 sm:text-5xl"
          />
          <span className="absolute right-0 bottom-0 flex size-8 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md transition-colors group-hover:bg-accent">
            {busy ? <Loader2 className="size-4 animate-spin" /> : <Camera className="size-4" />}
          </span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onSelect={() => input.current?.click()}>
            <ImageUp /> {hasPicture ? "Upload a new photo" : "Upload a photo"}
          </DropdownMenuItem>
          {hasPicture && (
            <DropdownMenuItem onSelect={remove}>
              <Trash2 /> Remove photo
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
