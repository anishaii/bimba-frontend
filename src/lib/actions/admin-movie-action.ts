"use server";

import { revalidatePath } from "next/cache";
import { createMovie, deleteMovie, updateMovie, uploadPoster } from "../api/admin/movie";
import { getErrorMessage } from "../api/error";
import type { ActionResult } from "@/types/api";
import type { Movie, MovieInput } from "@/types/movie";

// The landing page, Discover and Explore all show films, so they are rebuilt after any change.
const refreshSite = () => revalidatePath("/", "layout");

export async function handleCreateMovie(input: MovieInput): Promise<ActionResult<Movie>> {
  try {
    const result = await createMovie(input);
    refreshSite();
    return { success: true, message: result.message, data: result.data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not add the film") };
  }
}

export async function handleUpdateMovie(id: string, input: Partial<MovieInput>): Promise<ActionResult<Movie>> {
  try {
    const result = await updateMovie(id, input);
    refreshSite();
    return { success: true, message: result.message, data: result.data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not save the film") };
  }
}

export async function handleDeleteMovie(id: string): Promise<ActionResult> {
  try {
    const result = await deleteMovie(id);
    refreshSite();
    return { success: true, message: result.message };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not delete the film") };
  }
}

export async function handleUploadPoster(id: string, formData: FormData): Promise<ActionResult<Movie>> {
  try {
    const file = formData.get("poster");
    if (!(file instanceof File) || file.size === 0) return { success: false, message: "Please choose an image." };
    if (file.size > 2 * 1024 * 1024) return { success: false, message: "The poster must be 2 MB or smaller." };
    const result = await uploadPoster(id, file, file.name);
    refreshSite();
    return { success: true, message: result.message, data: result.data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not upload the poster") };
  }
}
