import axiosInstance from "../axios-instance";
import { API } from "../endpoints";
import type { ApiResponse } from "@/types/api";
import type { AdminUser } from "@/types/user";

// Admin only; the token is attached by axiosInstance.
export const getUsers = async (query: { page?: number; limit?: number; search?: string } = {}) =>
  (await axiosInstance.get<ApiResponse<AdminUser[]>>(API.ADMIN.USER.LIST, { params: query })).data;

export const deleteUser = async (id: string) => (await axiosInstance.delete<ApiResponse<null>>(API.ADMIN.USER.DELETE(id))).data;
