import axiosInstance from "./axios-instance";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { AuthResult, User } from "@/types/user";
import type { Genre } from "../constants";

export const register = async (body: { username: string; email: string; password: string }) =>
  (await axiosInstance.post<ApiResponse<AuthResult>>(API.AUTH.REGISTER, body)).data;

export const login = async (body: { email: string; password: string }) =>
  (await axiosInstance.post<ApiResponse<AuthResult>>(API.AUTH.LOGIN, body)).data;

export const whoami = async () => (await axiosInstance.get<ApiResponse<User>>(API.AUTH.WHOAMI)).data;

// pick exactly 3 genres, or skip
export const completeOnboarding = async (body: { preferredGenres: Genre[]; skip: boolean }) =>
  (await axiosInstance.put<ApiResponse<User>>(API.AUTH.ONBOARDING, body)).data;
