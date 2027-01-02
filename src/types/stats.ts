// What GET /api/admin/stats returns (bimba-backend/src/services/admin-stats.service.ts). Counts only.
export interface RankedFilm {
  movieId: string;
  title: string;
  year: number;
  count: number;
}

export interface LabelCount {
  label: string;
  count: number;
}

export interface AdminStats {
  totals: {
    films: number;
    testers: number; // accounts that are not admins
    testerTarget: number;
    testersWhoActed: number;
    ratings: number;
    avgRatingsPerTester: number;
    filmsWithRatings: number;
    filmsWithoutRatings: number;
  };
  signupsPerDay: { date: string; count: number }[]; // oldest first
  mostRated: RankedFilm[];
  mostSaved: RankedFilm[];
  concentration: { top: number; ratings: number; percent: number }[];
  byLanguage: LabelCount[];
  byGenre: LabelCount[];
}
