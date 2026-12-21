import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Your logo image lives in public/images/bimba-logo.png. Replace the file to change it.
// "unoptimized": the logo is a small file, and this way a replaced picture shows up straight away
// (Next.js otherwise keeps a cached copy of the old one for hours).
export default function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Bimba home" className={cn("inline-block", className)}>
      <Image src="/images/bimba-logo.png" alt="Bimba" width={379} height={131} priority unoptimized className="h-[30px] w-auto" />
    </Link>
  );
}
