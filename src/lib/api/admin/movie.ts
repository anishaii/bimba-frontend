import axiosInstance from "../axios-instance";
import { API } from "../endpoints";
import type { ApiResponse } from "@/types/api";
import type { Movie, MovieInput } from "@/types/movie";

// All admin routes need a logged-in admin; the token is attached by axiosInstance.
export const createMovie = async (body: MovieInput) =>
  (await axiosInstance.post<ApiResponse<Movie>>(API.ADMIN.MOVIE.CREATE, body)).data;

export const updateMovie = async (id: string, body: Partial<MovieInput>) =>
  (await axiosInstance.put<ApiResponse<Movie>>(API.ADMIN.MOVIE.UPDATE(id), body)).data;

export const deleteMovie = async (id: string) =>
  (await axiosInstance.delete<ApiResponse<null>>(API.ADMIN.MOVIE.DELETE(id))).data;

// poster: one image in the form field "poster" (JPEG, PNG or WebP, max 2 MB)
export const uploadPoster = async (id: string, image: Blob, fileName = "poster.jpg") => {
  const form = new FormData();
  form.append("poster", image, fileName);
  return (await axiosInstance.post<ApiResponse<Movie>>(API.ADMIN.MOVIE.POSTER(id), form, { headers: { "Content-Type": "multipart/form-data" } })).data;
};
