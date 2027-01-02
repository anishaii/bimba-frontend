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

// "Explore by mood" tiles on Discover. Each mood is a set of existing genres, with a short line for its page.
export const MOODS = [
  { slug: "thought-provoking", label: "Something thought-provoking", blurb: "Dramas, social stories, political films and biographies that stay with you.", genres: ["Drama", "Social", "Political", "Biographical"] },
  { slug: "dark-mysterious", label: "Dark and mysterious", blurb: "Thrillers, crime, mystery and horror for a tense night.", genres: ["Thriller", "Crime", "Mystery", "Horror"] },
  { slug: "heartwarming", label: "Heartwarming stories", blurb: "Family stories, romance and musicals that feel good.", genres: ["Family", "Romance", "Musical"] },
  { slug: "laugh", label: "Laugh a little", blurb: "Comedies to lighten the mood.", genres: ["Comedy"] },
  { slug: "stories-of-nepal", label: "Stories of Nepal", blurb: "Historical films, social stories and documentaries about Nepal.", genres: ["Historical", "Social", "Documentary"] },
] as const satisfies readonly { slug: string; label: string; blurb: string; genres: readonly Genre[] }[];
