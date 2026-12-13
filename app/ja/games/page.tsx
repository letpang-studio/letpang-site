import GamesRoom from "@/components/GamesRoom";
import { gameLinks } from "@/components/HomeOutro";

export const metadata = {
  alternates: { canonical: "/ja/games", languages: { ko: "/games", en: "/en/games", ja: "/ja/games", "x-default": "/en/games" } },
  title: "あそび部屋",
  description: "灯りの消えた部屋で、小さな友だちが待っています。",
};
export default function GamesPage() {
  return <GamesRoom locale="ja" links={gameLinks("ja")} />;
}
