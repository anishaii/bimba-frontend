import axiosInstance from "./axios-instance";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { AuthResult, User } from "@/types/user";
import type { Genre } from "../constants";
import type { Movie } from "@/types/movie";

export const register = async (body: { username: string; email: string; password: string }) =>
  (await axiosInstance.post<ApiResponse<AuthResult>>(API.AUTH.REGISTER, body)).data;

export const login = async (body: { email: string; password: string }) =>
  (await axiosInstance.post<ApiResponse<AuthResult>>(API.AUTH.LOGIN, body)).data;

export const whoami = async () => (await axiosInstance.get<ApiResponse<User>>(API.AUTH.WHOAMI)).data;

// pick exactly 3 genres, or skip
export const completeOnboarding = async (body: { preferredGenres: Genre[]; skip: boolean }) =>
  (await axiosInstance.put<ApiResponse<User>>(API.AUTH.ONBOARDING, body)).data;

// username and / or genres (genres must be exactly 3 different ones)
export const updateProfile = async (body: { username?: string; preferredGenres?: Genre[] }) =>
  (await axiosInstance.put<ApiResponse<User>>(API.AUTH.UPDATE, body)).data;

export const changePassword = async (body: { currentPassword: string; newPassword: string; confirmPassword: string }) =>
  (await axiosInstance.put<ApiResponse<null>>(API.AUTH.CHANGE_PASSWORD, body)).data;

// profile picture: one image in the form field "avatar" (JPEG, PNG or WebP, max 2 MB)
export const uploadAvatar = async (image: Blob, fileName = "avatar.jpg") => {
  const form = new FormData();
  form.append("avatar", image, fileName);
  // multipart instead of the default JSON; axios adds the boundary itself
  return (await axiosInstance.put<ApiResponse<User>>(API.AUTH.AVATAR, form, { headers: { "Content-Type": "multipart/form-data" } })).data;
};

export const removeAvatar = async () => (await axiosInstance.delete<ApiResponse<User>>(API.AUTH.AVATAR)).data;

// the profile's favourite films, in the order the user chose them
export const getFavourites = async () => (await axiosInstance.get<ApiResponse<Movie[]>>(API.AUTH.FAVOURITES)).data;

// replaces the whole list (up to 4 film ids); an empty list clears it
export const setFavourites = async (movieIds: string[]) =>
  (await axiosInstance.put<ApiResponse<Movie[]>>(API.AUTH.FAVOURITES, { movieIds })).data;
