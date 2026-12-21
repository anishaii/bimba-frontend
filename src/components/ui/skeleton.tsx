import { cn } from "@/lib/utils";

// grey pulsing block shown while content loads (loading.tsx files use it)
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="skeleton" className={cn("animate-pulse rounded-lg bg-muted", className)} {...props} />;
}

export { Skeleton };
