"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { loginPath } from "@/lib/redirect";

// "Sign in" remembers which page the visitor was on, so login can send them back to it.
export default function SignInButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  const pathname = usePathname();
  const href = pathname === "/" ? loginPath() : loginPath(pathname);
  return (
    <Button asChild variant="outline" className={className} onClick={onClick}>
      <Link href={href}>Sign in</Link>
    </Button>
  );
}
