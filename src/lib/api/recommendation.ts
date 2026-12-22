import axiosInstance from "./axios-instance";
import { API } from "./endpoints";
import type { ApiResponse } from "@/types/api";
import type { RecommendedMovie, SimilarMovie } from "@/types/recommendation";

// "Recommended for you": needs a logged-in user. Each film comes with a `reason` to show.
export const getRecommendedForMe = async (limit = 20) =>
  (await axiosInstance.get<ApiResponse<RecommendedMovie[]>>(API.RECOMMENDATION.FOR_ME, { params: { limit } })).data;

// "Similar picks" for one film. Public; logged-in users also get their heart / bookmark / rating on each card.
export const getSimilarMovies = async (movieId: string, limit = 6) =>
  (await axiosInstance.get<ApiResponse<SimilarMovie[]>>(API.RECOMMENDATION.SIMILAR(movieId), { params: { limit } })).data;
