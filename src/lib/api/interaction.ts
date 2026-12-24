import axiosInstance from "./axios-instance";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { InteractionPatch, UserState } from "@/types/interaction";
import type { Movie } from "@/types/movie";

// the heart, the bookmark and the stars all go through this one call
export const setInteraction = async (movieId: string, patch: InteractionPatch) =>
  (await axiosInstance.put<ApiResponse<UserState>>(API.INTERACTION.SET(movieId), patch)).data;

// the user's watchlist, watched (logged or rated), liked or rated films, newest first
export const getMine = async (type: "watchlist" | "watched" | "liked" | "rated", params: { page?: number; limit?: number } = {}) =>
  (await axiosInstance.get<ApiResponse<Movie[]>>(API.INTERACTION.MINE, { params: { type, ...params } })).data;
