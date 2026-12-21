import type { Metadata } from "next";
import { safeNext } from "@/lib/redirect";
import AuthCard from "../_components/AuthCard";
import RegisterForm from "./_components/RegisterForm";

export const metadata: Metadata = { title: "Create account · Bimba" };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const { next } = await searchParams;
  return (
    <AuthCard wide>
      <RegisterForm next={safeNext(next)} />
    </AuthCard>
  );
}
