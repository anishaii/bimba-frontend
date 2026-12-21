"use server";
import { cookies } from "next/headers";
import type { User } from "@/types/user";

const TOKEN_COOKIE = "auth_token";
const USER_COOKIE = "user_data";
// matches the backend's JWT_EXPIRES_IN default of 7 days
const MAX_AGE = 60 * 60 * 24 * 7;

const baseOptions = {
  httpOnly: true, // JavaScript in the browser can never read the token
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE,
};

export async function setTokenCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set({ name: TOKEN_COOKIE, value: token, ...baseOptions });
}

export async function getTokenCookie() {
  const cookieStore = await cookies();
  return cookieStore.get(TOKEN_COOKIE)?.value;
}

export async function storeUserData(user: User) {
  const cookieStore = await cookies();
  // only the fields the UI and proxy need, never anything secret
  const { _id, username, email, role, imageUrl, preferredGenres, onboardingCompleted } = user;
  cookieStore.set({
    name: USER_COOKIE,
    value: JSON.stringify({ _id, username, email, role, imageUrl, preferredGenres, onboardingCompleted }),
    ...baseOptions,
  });
}

export async function getUserData(): Promise<User | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(USER_COOKIE)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

export async function clearAuthCookies() {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_COOKIE);
  cookieStore.delete(USER_COOKIE);
}
