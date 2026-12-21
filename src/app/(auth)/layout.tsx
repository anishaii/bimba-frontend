import Link from "next/link";
import Logo from "@/components/layout/Logo";

// Login and register: a frosted glass card over a picture.
// Replace public/images/auth-bg.svg with your own image (png or jpg works too, update the path below).
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-theme relative isolate min-h-screen overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[url('/images/auth-bg.svg')] bg-cover bg-center blur-[3px] scale-105"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-background/60 via-background/40 to-background/80" />

      <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center px-4 py-6">
        <div className="mb-4 flex justify-center">
          <Logo />
        </div>
        {children}
        <Link href="/" className="mt-4 text-center text-sm text-ivory/80 hover:text-gold">
          ← Back to Bimba
        </Link>
      </main>
    </div>
  );
}
