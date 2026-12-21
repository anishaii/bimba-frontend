import type { Metadata } from "next";
import { safeNext } from "@/lib/redirect";
import GenrePicker from "./_components/GenrePicker";

export const metadata: Metadata = { title: "Pick your genres · Bimba" };

export default async function GenresPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const { next } = await searchParams;
  return <GenrePicker next={safeNext(next)} />;
}
