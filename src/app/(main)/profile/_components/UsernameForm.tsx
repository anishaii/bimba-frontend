"use client";

import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { handleUpdateProfile } from "@/lib/actions/profile-action";
import { useAuth } from "@/lib/context/AuthContext";
import { usernameSchema, type UsernameData } from "../_schema/schema";

export default function UsernameForm({ username }: { username: string }) {
  const router = useRouter();
  const { setUser } = useAuth();
  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<UsernameData>({ resolver: zodResolver(usernameSchema), defaultValues: { username } });

  // the backend stores usernames in lowercase
  const typed = useWatch({ control, name: "username" });
  const unchanged = typed.trim().toLowerCase() === username;

  const onSubmit = async (data: UsernameData) => {
    try {
      const result = await handleUpdateProfile({ username: data.username });
      if (!result.success || !result.data) {
        if (result.message.toLowerCase().includes("taken")) setError("username", { message: result.message });
        else toast.error(result.message);
        return;
      }
      setUser(result.data);
      reset({ username: result.data.username });
      toast.success("Username updated");
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
      <Field id="username" label="Username" error={errors.username?.message}>
        <Input
          id="username"
          autoComplete="username"
          aria-invalid={!!errors.username}
          aria-describedby={errors.username ? "username-error" : undefined}
          {...register("username")}
        />
      </Field>
      <Button type="submit" disabled={unchanged || isSubmitting} className="self-start">
        {isSubmitting ? "Saving…" : "Save username"}
      </Button>
    </form>
  );
}
