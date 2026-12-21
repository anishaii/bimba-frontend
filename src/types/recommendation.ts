import type { Movie } from "./movie";
import type { UserState } from "./interaction";

// score of each feature block (genres, tags, director, cast, synopsis, title)
export type BlockScores = Record<string, number>;

// GET /api/recommendation/similar/:movieId
export interface SimilarMovie extends Movie {
  similarity: {
    score: number;
    sharedGenres: string[];
    sharedDirectors: string[];
    sharedCast: string[];
    sharedTags: string[];
    blocks: BlockScores;
  };
}

// GET /api/recommendation/for-me
// Show `reason` to the user, not the score: scores are low (about 0.2 to 0.5) by design.
export interface RecommendedMovie extends Movie {
  recommendation: {
    // null for the discovery mix, which is not scored
    score: number | null;
    basedOn: "activity" | "genres" | "discovery";
    reason: string;
    becauseOf?: { movieId: string; title: string };
    blocks?: BlockScores;
  };
  userState: UserState;
}
