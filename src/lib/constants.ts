// Mirrors bimba-backend/src/configs (genres.ts and languages.ts). Keep the two in sync.
export const GENRES = [
  "Action",
  "Adventure",
  "Animation",
  "Biographical",
  "Comedy",
  "Crime",
  "Documentary",
  "Drama",
  "Family",
  "Fantasy",
  "Historical",
  "Horror",
  "Musical",
  "Mystery",
  "Political",
  "Romance",
  "Social",
  "Sports",
  "Thriller",
] as const;

export type Genre = (typeof GENRES)[number];

export const LANGUAGES = [
  "Nepali",
  "Newari",
  "Maithili",
  "Bhojpuri",
  "Tamang",
  "Tharu",
  "Limbu",
  "Rai",
  "Gurung",
  "Magar",
  "Hindi",
  "English",
  "Other",
] as const;

export type Language = (typeof LANGUAGES)[number];

// How many genres a new user picks on the onboarding page.
export const ONBOARDING_GENRE_COUNT = 3;

// "Explore by mood" tiles on the landing page and Discover. Each mood is a set of existing genres.
export const MOODS = [
  { slug: "thought-provoking", label: "Something thought-provoking", genres: ["Drama", "Social", "Political", "Biographical"] },
  { slug: "dark-mysterious", label: "Dark and mysterious", genres: ["Thriller", "Crime", "Mystery", "Horror"] },
  { slug: "heartwarming", label: "Heartwarming stories", genres: ["Family", "Romance", "Musical"] },
  { slug: "laugh", label: "Laugh a little", genres: ["Comedy"] },
  { slug: "stories-of-nepal", label: "Stories of Nepal", genres: ["Historical", "Social", "Documentary"] },
] as const satisfies readonly { slug: string; label: string; genres: readonly Genre[] }[];
