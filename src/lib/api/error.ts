import axios from "axios";

// The backend always answers errors as { success: false, message }. Use that message when there is one.
export function getErrorMessage(error: unknown, fallback = "Something went wrong"): string {
  if (axios.isAxiosError(error)) {
    if (error.response?.data?.message) return String(error.response.data.message);
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      return "The server took too long to answer. Please try again.";
    }
    if (error.code === "ECONNREFUSED" || error.code === "ERR_NETWORK") {
      return "Cannot reach the server. Is the backend running?";
    }
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
