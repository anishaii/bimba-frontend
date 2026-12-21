import {
  Camera, Compass, Drama, Eye, Fingerprint, Ghost, Heart, Landmark, Laugh, Music, Siren, Sparkles, Swords, Trophy,
  UserRound, Users, Vote, WandSparkles, HandHeart,
  type LucideIcon,
} from "lucide-react";
import type { Genre } from "./constants";

// Each genre gets its own colour, icon and one-line hint, so the genre picker is not one flat green.
// Colours are soft tones that read well on the dark background.
export const GENRE_STYLE: Record<Genre, { color: string; icon: LucideIcon; hint: string }> = {
  Action: { color: "#F08A4B", icon: Swords, hint: "Fights and chases" },
  Adventure: { color: "#E3B04B", icon: Compass, hint: "Journeys and quests" },
  Animation: { color: "#F28DB2", icon: Sparkles, hint: "Drawn worlds" },
  Biographical: { color: "#C6A66B", icon: UserRound, hint: "True lives" },
  Comedy: { color: "#F5D547", icon: Laugh, hint: "Laugh out loud" },
  Crime: { color: "#8FA3B8", icon: Fingerprint, hint: "Law and the lawless" },
  Documentary: { color: "#5FB8B8", icon: Camera, hint: "Real stories" },
  Drama: { color: "#C9707A", icon: Drama, hint: "Human stories" },
  Family: { color: "#F2A97E", icon: Users, hint: "Watch together" },
  Fantasy: { color: "#A58BF5", icon: WandSparkles, hint: "Myth and magic" },
  Historical: { color: "#C58F5A", icon: Landmark, hint: "Stories from the past" },
  Horror: { color: "#D8504D", icon: Ghost, hint: "Fear after dark" },
  Musical: { color: "#E879C6", icon: Music, hint: "Songs carry the story" },
  Mystery: { color: "#6F8FE8", icon: Eye, hint: "Follow the clues" },
  Political: { color: "#7FB2E5", icon: Vote, hint: "Power and its price" },
  Romance: { color: "#F0708F", icon: Heart, hint: "Love stories" },
  Social: { color: "#6CC4A1", icon: HandHeart, hint: "Life in society" },
  Sports: { color: "#9BD05A", icon: Trophy, hint: "Rivalry and glory" },
  Thriller: { color: "#7C6CF0", icon: Siren, hint: "Edge of your seat" },
};
