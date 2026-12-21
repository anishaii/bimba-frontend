import axios from "axios";
import { getTokenCookie } from "../cookies";
import { API_BASE_URL } from "../utils";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000, // a stuck backend gives an error instead of loading forever
});

// Attach the JWT to every request when the user is logged in.
// This runs on the server (server actions and server components), where the cookie can be read.
axiosInstance.interceptors.request.use(async (config) => {
  const token = await getTokenCookie();
  if (token) config.headers.set("Authorization", `Bearer ${token}`);
  return config;
});

export default axiosInstance;
