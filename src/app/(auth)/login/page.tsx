import type { Metadata } from "next";
import { safeNext } from "@/lib/redirect";
import AuthCard from "../_components/AuthCard";
import LoginForm from "./_components/LoginForm";

export const metadata: Metadata = { title: "Log in · Bimba" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const { next } = await searchParams;
  return (
    <AuthCard>
      <LoginForm next={safeNext(next)} />
    </AuthCard>
  );
}
