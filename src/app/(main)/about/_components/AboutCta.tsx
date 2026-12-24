"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/context/AuthContext";
import { ROUTES } from "@/lib/routes";

// Visitors are invited to join, people who are logged in go to their own recommendations.
export default function AboutCta() {
  const { user } = useAuth();
  return (
    <div className="flex flex-wrap gap-3">
      {user ? (
        <Button asChild>
          <Link href={ROUTES.discover}>Go to Discover</Link>
        </Button>
      ) : (
        <Button asChild>
          <Link href={ROUTES.register}>Create an account</Link>
        </Button>
      )}
      <Button asChild variant="outline">
        <Link href={ROUTES.explore}>Explore films</Link>
      </Button>
    </div>
  );
}
