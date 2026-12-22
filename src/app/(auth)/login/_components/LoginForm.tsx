"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { handleLogin } from "@/lib/actions/auth-action";
import { useAuth } from "@/lib/context/AuthContext";
import { afterAuthPath } from "@/lib/redirect";
import { ROUTES } from "@/lib/routes";
import { loginSchema, type LoginData } from "../_schema/schema";

export default function LoginForm({ next }: { next: string | null }) {
  const router = useRouter();
  const { setUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginData>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "" } });

  const onSubmit = async (values: LoginData) => {
    try {
      const result = await handleLogin(values);
      if (!result.success || !result.data) {
        toast.error(result.message);
        return;
      }
      setUser(result.data); // the navbar updates straight away
      toast.success(`Welcome back, ${result.data.username}`);
      router.replace(afterAuthPath(result.data, next));
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const registerHref = next ? `${ROUTES.register}?next=${encodeURIComponent(next)}` : ROUTES.register;

  return (
    <>
      <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Your cinema club</p>
      <h1 className="mt-2 text-4xl">Welcome back</h1>
      <p className="mt-2 text-muted-foreground">Sign in to rate films, save them and get recommendations.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 flex flex-col gap-5">
        <Field id="email" label="Email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
        </Field>

        <Field id="password" label="Password" error={errors.password?.message}>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
          />
        </Field>

        <Button type="submit" size="lg" className="mt-1 w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        New to Bimba?{" "}
        <Link href={registerHref} className="font-semibold text-gold underline underline-offset-4 hover:text-ivory">
          Sign up
        </Link>
      </p>
    </>
  );
}
