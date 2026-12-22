"use client";

import { Button } from "@/components/ui/button";

// Shown when the film could not be loaded for another reason (for example the server is down).
export default function MovieError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-3xl">This film could not be loaded</h1>
      <p className="text-muted-foreground">Please check that the Bimba server is running, then try again.</p>
      <Button size="lg" onClick={reset} className="mt-2">
        Try again
      </Button>
    </main>
  );
}
