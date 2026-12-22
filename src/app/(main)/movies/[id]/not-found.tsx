import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";

export default function MovieNotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Film not found</p>
      <h1 className="text-3xl sm:text-4xl">We could not find that film</h1>
      <p className="text-muted-foreground">The link may be old, or the film may have been removed.</p>
      <Button asChild size="lg" className="mt-2">
        <Link href={ROUTES.explore}>Browse all films</Link>
      </Button>
    </main>
  );
}
