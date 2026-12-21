import type { Metadata } from "next";
import { DM_Sans, Noto_Serif_Devanagari, Playfair_Display } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/context/AuthContext";
import { getUserData } from "@/lib/cookies";
import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });
const notoDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
});

export const metadata: Metadata = {
  title: "Bimba · Discover Nepali cinema",
  description:
    "Bimba helps you find Nepali films that match your taste, from celebrated classics to overlooked gems.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // read the logged-in user on the server so the navbar is correct from the first paint
  const initialUser = await getUserData();
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${playfair.variable} ${notoDevanagari.variable} h-full`}
    >
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) add attributes to <body> before React loads */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <AuthProvider initialUser={initialUser}>{children}</AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
