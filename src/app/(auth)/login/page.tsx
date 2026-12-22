import type { Metadata } from "next";
import { safeNext } from "@/lib/redirect";
import LoginForm from "./_components/LoginForm";

export const metadata: Metadata = { title: "Log in · Bimba" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const { next } = await searchParams;
  return <LoginForm next={safeNext(next)} />;
}
