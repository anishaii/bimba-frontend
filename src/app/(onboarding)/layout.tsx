import Logo from "@/components/layout/Logo";

// Genre picker: same picture and glass look as login and register, but wider.
export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-theme relative isolate min-h-screen overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-20 scale-105 bg-[url('/images/auth-bg.svg')] bg-cover bg-center blur-[3px]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-background/70 via-background/55 to-background/90" />
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 pt-5">
        <header className="flex items-center justify-between">
          <Logo />
        </header>
        {children}
      </div>
    </div>
  );
}
