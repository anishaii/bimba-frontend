"use server";

import { register, login, whoami, completeOnboarding } from "../api/auth";
import { getErrorMessage } from "../api/error";
import { clearAuthCookies, setTokenCookie, storeUserData } from "../cookies";
import type { ActionResult } from "@/types/api";
import type { User } from "@/types/user";
import type { Genre } from "../constants";

// REGISTER: the backend logs the new user in straight away, so we store the session here too.
export async function handleRegister(data: {
  username: string;
  email: string;
  password: string;
}): Promise<ActionResult<User>> {
  try {
    const result = await register(data);
    await setTokenCookie(result.data.token);
    await storeUserData(result.data.user);
    return { success: true, message: result.message, data: result.data.user };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Registration failed") };
  }
}

export async function handleLogin(data: { email: string; password: string }): Promise<ActionResult<User>> {
  try {
    const result = await login(data);
    await setTokenCookie(result.data.token);
    await storeUserData(result.data.user);
    return { success: true, message: result.message, data: result.data.user };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Login failed") };
  }
}

export async function handleLogout(): Promise<void> {
  await clearAuthCookies();
}

// Fresh user details from the backend (also refreshes the cookie copy).
export async function handleWhoami(): Promise<ActionResult<User>> {
  try {
    const result = await whoami();
    await storeUserData(result.data);
    return { success: true, message: result.message, data: result.data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not load your account") };
  }
}

// Genre-picking page: exactly 3 genres, or skip.
export async function handleOnboarding(data: { preferredGenres: Genre[]; skip: boolean }): Promise<ActionResult<User>> {
  try {
    const result = await completeOnboarding(data);
    await storeUserData(result.data); // proxy.ts reads onboardingCompleted from this cookie
    return { success: true, message: result.message, data: result.data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not save your genres") };
  }
}
