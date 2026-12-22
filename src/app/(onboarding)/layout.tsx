import Logo from "@/components/layout/Logo";

// Genre picker: calm dark page with a very soft colour glow, so the genre colours do the talking.
export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-theme relative isolate min-h-screen overflow-hidden bg-background">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_15%_0%,rgb(240_138_75/0.10),transparent),radial-gradient(50%_45%_at_90%_10%,rgb(165_139_245/0.10),transparent),radial-gradient(60%_50%_at_50%_100%,rgb(95_184_184/0.10),transparent)]"
      />
      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-5 pt-6">
        <header className="flex items-center justify-between">
          <Logo />
        </header>
        {children}
      </div>
    </div>
  );
}
