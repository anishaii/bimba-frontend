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
import { handleRegister } from "@/lib/actions/auth-action";
import { useAuth } from "@/lib/context/AuthContext";
import { afterAuthPath } from "@/lib/redirect";
import { ROUTES } from "@/lib/routes";
import { registerSchema, type RegisterData } from "../_schema/schema";

export default function RegisterForm({ next }: { next: string | null }) {
  const router = useRouter();
  const { setUser } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async ({ username, email, password }: RegisterData) => {
    try {
      const result = await handleRegister({ username, email, password });
      if (!result.success || !result.data) {
        toast.error(result.message);
        return;
      }
      setUser(result.data);
      toast.success(`Welcome to Bimba, ${result.data.username}`);
      // a new account always has onboardingCompleted = false, so this goes to the genre picker
      router.replace(afterAuthPath(result.data, next));
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const loginHref = next ? `${ROUTES.login}?next=${encodeURIComponent(next)}` : ROUTES.login;

  return (
    <>
      <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Your cinema club</p>
      <h1 className="mt-2 text-4xl">Make it yours</h1>
      <p className="mt-2 text-muted-foreground">Create an account and Bimba will suggest Nepali films you will love.</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="username" label="Username" error={errors.username?.message}>
            <Input
              id="username"
              autoComplete="username"
              placeholder="3 to 20 letters, numbers, _"
              aria-invalid={!!errors.username}
              aria-describedby={errors.username ? "username-error" : undefined}
              {...register("username")}
            />
          </Field>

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
              autoComplete="new-password"
              placeholder="At least 8 characters"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              {...register("password")}
            />
          </Field>

          <Field id="confirmPassword" label="Confirm password" error={errors.confirmPassword?.message}>
            <PasswordInput
              id="confirmPassword"
              autoComplete="new-password"
              placeholder="Type it again"
              aria-invalid={!!errors.confirmPassword}
              aria-describedby={errors.confirmPassword ? "confirmPassword-error" : undefined}
              {...register("confirmPassword")}
            />
          </Field>
        </div>

        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Creating account…" : "Create account"}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href={loginHref} className="font-semibold text-gold underline underline-offset-4 hover:text-ivory">
          Sign in
        </Link>
      </p>
    </>
  );
}
