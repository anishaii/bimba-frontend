"use server";

import { changePassword, getFavourites, removeAvatar, setFavourites, updateProfile, uploadAvatar } from "../api/auth";
import { getMovies } from "../api/movie";
import { getErrorMessage } from "../api/error";
import { storeUserData } from "../cookies";
import type { ActionResult } from "@/types/api";
import type { Movie } from "@/types/movie";
import type { User } from "@/types/user";
import type { Genre } from "../constants";

// Username and / or genres. The cookie copy of the user is refreshed so the navbar stays correct.
export async function handleUpdateProfile(data: {
  username?: string;
  preferredGenres?: Genre[];
}): Promise<ActionResult<User>> {
  try {
    const result = await updateProfile(data);
    await storeUserData(result.data);
    return { success: true, message: result.message, data: result.data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not update your profile") };
  }
}

const MAX_AVATAR_BYTES = 2 * 1024 * 1024; // same as the backend

// The picture arrives already cropped and shrunk by the browser (see lib/image.ts).
export async function handleUploadAvatar(formData: FormData): Promise<ActionResult<User>> {
  const image = formData.get("avatar");
  if (!(image instanceof File) || image.size === 0) return { success: false, message: "Choose a picture first" };
  if (image.size > MAX_AVATAR_BYTES) return { success: false, message: "The picture must be 2 MB or smaller" };
  try {
    const result = await uploadAvatar(image);
    await storeUserData(result.data); // the navbar reads the picture from this cookie
    return { success: true, message: result.message, data: result.data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not upload your picture") };
  }
}

export async function handleRemoveAvatar(): Promise<ActionResult<User>> {
  try {
    const result = await removeAvatar();
    await storeUserData(result.data);
    return { success: true, message: result.message, data: result.data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not remove your picture") };
  }
}

export async function handleChangePassword(data: {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}): Promise<ActionResult> {
  try {
    const result = await changePassword(data);
    return { success: true, message: result.message };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not change your password") };
  }
}

export async function handleSetFavourites(movieIds: string[]): Promise<ActionResult<Movie[]>> {
  try {
    const result = await setFavourites(movieIds);
    return { success: true, message: result.message, data: result.data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not save your favourite films") };
  }
}

export async function handleGetFavourites(): Promise<ActionResult<Movie[]>> {
  try {
    const result = await getFavourites();
    return { success: true, message: result.message, data: result.data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not load your favourite films") };
  }
}

// The title search inside the "pick a favourite film" box.
export async function handleSearchMovies(query: string): Promise<ActionResult<Movie[]>> {
  const search = query.trim().slice(0, 60);
  if (search.length < 2) return { success: true, message: "Type at least 2 letters", data: [] };
  try {
    const result = await getMovies({ search, limit: 8, sort: "title" });
    return { success: true, message: result.message, data: result.data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Search failed") };
  }
}
