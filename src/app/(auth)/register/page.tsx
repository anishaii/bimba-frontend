import type { Metadata } from "next";
import { safeNext } from "@/lib/redirect";
import RegisterForm from "./_components/RegisterForm";

export const metadata: Metadata = { title: "Create account · Bimba" };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const { next } = await searchParams;
  return <RegisterForm next={safeNext(next)} />;
}
