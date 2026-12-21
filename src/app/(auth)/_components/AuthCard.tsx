import { cn } from "@/lib/utils";

// The frosted glass box. Register uses wide so its fields sit side by side and fit on one screen.
export default function AuthCard({ wide = false, children }: { wide?: boolean; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "mx-auto w-full rounded-2xl border border-white/15 bg-background/35 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-7",
        wide ? "max-w-2xl" : "max-w-md",
      )}
    >
      {children}
    </div>
  );
}
