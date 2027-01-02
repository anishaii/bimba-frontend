import axiosInstance from "../axios-instance";
import { API } from "../endpoints";
import type { ApiResponse } from "@/types/api";
import type { AdminStats } from "@/types/stats";

// Admin only; the token is attached by axiosInstance.
export const getStats = async () => (await axiosInstance.get<ApiResponse<AdminStats>>(API.ADMIN.STATS)).data;
