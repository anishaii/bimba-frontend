import { Skeleton } from "@/components/ui/skeleton";

// Shown while the film is loading.
export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6">
      <Skeleton className="h-5 w-24" />
      <div className="mt-6 grid gap-8 md:grid-cols-[17rem_1fr] md:gap-12 lg:grid-cols-[20rem_1fr]">
        <Skeleton className="mx-auto aspect-[2/3] w-56 md:w-full" />
        <div>
          <Skeleton className="h-8 w-56" />
          <Skeleton className="mt-5 h-14 w-3/4" />
          <Skeleton className="mt-4 h-5 w-48" />
          <Skeleton className="mt-8 h-12 w-80" />
          <Skeleton className="mt-10 h-24 w-full max-w-2xl" />
        </div>
      </div>
    </div>
  );
}
