import axios from "axios";
import { API_BASE_URL } from "../utils";

// For pages that show public data (landing page). No token is attached, and no cookie is read,
// so these pages do not need a logged-in user.
const publicAxios = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 8000,
});

export default publicAxios;
