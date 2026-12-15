import GamesRoom from "@/components/GamesRoom";
import { gameLinks } from "@/components/HomeOutro";

export const metadata = {
  alternates: { canonical: "/games", languages: { ko: "/games", en: "/en/games", ja: "/ja/games", "x-default": "/en/games" } },
  title: "놀이방",
  description: "불 꺼진 방, 작은 친구들이 기다려요.",
};
export default function GamesPage() {
  return <GamesRoom locale="ko" links={gameLinks("ko")} />;
}
