import { z } from "zod";

// Same rules as the backend (user.type.ts). The backend turns the username into lowercase.
export const registerSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(3, "Username must be at least 3 characters")
      .max(20, "Username must be at most 20 characters")
      .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers and underscores"),
    email: z.string().trim().min(1, "Email is required").pipe(z.email("Invalid email address")),
    password: z.string().min(8, "Password must be at least 8 characters long"),
    // only the frontend checks this one
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegisterData = z.infer<typeof registerSchema>;
