"use server";

import { deleteUser } from "../api/admin/user";
import { getErrorMessage } from "../api/error";
import type { ActionResult } from "@/types/api";

export async function handleDeleteUser(id: string): Promise<ActionResult> {
  try {
    const result = await deleteUser(id);
    return { success: true, message: result.message };
  } catch (error) {
    return { success: false, message: getErrorMessage(error, "Could not delete the user") };
  }
}
