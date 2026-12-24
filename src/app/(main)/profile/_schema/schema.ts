import { z } from "zod";

// Same rules as the backend (user.type.ts and user.dto.ts).
export const usernameSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must be at most 20 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers and underscores"),
});
export type UsernameData = z.infer<typeof usernameSchema>;

// The backend asks for the new password twice (confirmPassword), so this form does too.
export const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z.string().min(8, "New password must be at least 8 characters long"),
    confirmPassword: z.string().min(1, "Please confirm the new password"),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: "The two new passwords do not match",
    path: ["confirmPassword"],
  });
export type PasswordData = z.infer<typeof passwordSchema>;
