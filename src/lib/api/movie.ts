import axiosInstance from "./axios-instance";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { Movie, MovieQuery } from "@/types/movie";

export const getMovies = async (query: MovieQuery = {}) =>
  (await axiosInstance.get<ApiResponse<Movie[]>>(API.MOVIE.LIST, { params: query })).data;

export const getMovieById = async (id: string) =>
  (await axiosInstance.get<ApiResponse<Movie>>(API.MOVIE.BY_ID(id))).data;

// every film, fetched page by page, with the logged-in user's heart / bookmark / rating on each one
export async function getAllMovies(): Promise<Movie[]> {
  const first = await getMovies({ page: 1, limit: 50 });
  const totalPages = first.meta?.totalPages ?? 1;
  const rest = await Promise.all(
    Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => getMovies({ page: i + 2, limit: 50 })),
  );
  return [first, ...rest].flatMap((response) => response.data);
}

// ---- public versions (no token) used by the landing page ----
import publicAxios from "./public-axios";

export const getMoviesPublic = async (query: MovieQuery = {}) =>
  (await publicAxios.get<ApiResponse<Movie[]>>(API.MOVIE.LIST, { params: query })).data;

// the films chosen for the landing page hero
export const getFeaturedMoviesPublic = async () => (await getMoviesPublic({ featured: true, limit: 8 })).data;

// every film, fetched page by page (the backend returns at most 50 per page)
export async function getAllMoviesPublic(): Promise<Movie[]> {
  const first = await getMoviesPublic({ page: 1, limit: 50 });
  const totalPages = first.meta?.totalPages ?? 1;
  const rest = await Promise.all(
    Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => getMoviesPublic({ page: i + 2, limit: 50 })),
  );
  return [first, ...rest].flatMap((response) => response.data);
}
