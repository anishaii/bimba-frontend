"use server";

import { setInteraction } from "../api/interaction";
import { getErrorMessage } from "../api/error";
import type { ActionResult } from "@/types/api";
import type { InteractionPatch, UserState } from "@/types/interaction";

// Heart, bookmark and stars. Runs on the server so the token cookie is attached.
export async function handleSetInteraction(movieId: string, patch: InteractionPatch): Promise<ActionResult<UserState>> {
  try {
    const result = await setInteraction(movieId, patch);
    return { success: true, message: result.message, data: result.data };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not save that") };
  }
}
