import GamesRoom from "@/components/GamesRoom";
import { gameLinks } from "@/components/HomeOutro";

export const metadata = {
  alternates: { canonical: "/en/games", languages: { ko: "/games", en: "/en/games", ja: "/ja/games", "x-default": "/en/games" } },
  title: "Playroom",
  description: "A room at night, and the little ones waiting in it.",
};
export default function GamesPage() {
  return <GamesRoom locale="en" links={gameLinks("en")} />;
}
