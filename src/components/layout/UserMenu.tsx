"use client";

import Link from "next/link";
import { Library, LayoutDashboard, LogOut, User as UserIcon } from "lucide-react";
import Avatar from "@/components/Avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/lib/context/AuthContext";
import { ROUTES } from "@/lib/routes";

// Avatar button in the navbar. Everyone gets Profile, Library and Log out.
// Only admins get "Admin panel" (the pages themselves are also blocked for non-admins by proxy.ts and the backend).
export default function UserMenu() {
  const { user, isAdmin, logout } = useAuth();
  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Account menu"
        className="flex size-11 items-center justify-center overflow-hidden rounded-full border border-border bg-secondary font-semibold text-foreground transition-colors hover:border-primary data-[state=open]:border-primary"
      >
        <Avatar username={user.username} imageUrl={user.imageUrl} className="size-full" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>
          <span className="block font-semibold">{user.username}</span>
          <span className="block text-xs font-normal text-muted-foreground">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={ROUTES.profile}>
            <UserIcon /> Profile
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href={ROUTES.library}>
            <Library /> Library
          </Link>
        </DropdownMenuItem>
        {isAdmin && (
          <DropdownMenuItem asChild>
            <Link href={ROUTES.dashboard}>
              <LayoutDashboard /> Admin panel
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => logout()}>
          <LogOut /> Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
