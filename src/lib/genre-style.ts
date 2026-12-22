import type { Genre } from "./constants";

// Each genre has its own soft colour, so the genre picker is not one flat green.
// The tones are picked to read well on the dark background.
export const GENRE_COLOR: Record<Genre, string> = {
  Action: "#F08A4B",
  Adventure: "#E3B04B",
  Animation: "#F28DB2",
  Biographical: "#C6A66B",
  Comedy: "#F5D547",
  Crime: "#8FA3B8",
  Documentary: "#5FB8B8",
  Drama: "#C9707A",
  Family: "#F2A97E",
  Fantasy: "#A58BF5",
  Historical: "#C58F5A",
  Horror: "#D8504D",
  Musical: "#E879C6",
  Mystery: "#6F8FE8",
  Political: "#7FB2E5",
  Romance: "#F0708F",
  Social: "#6CC4A1",
  Sports: "#9BD05A",
  Thriller: "#7C6CF0",
};
