import HomeHero from "@/components/HomeHero";
import HomeOutro from "@/components/HomeOutro";
import TitleFilm from "@/components/TitleFilm";
import WakppopSpotlight from "@/components/WakppopSpotlight";

export const metadata = {
  title: "レットパンスタジオ",
  description: "韓国語学習、ASMR、キャラクター収集。レットパンスタジオのスマートフォン向けゲームとアプリをご紹介します。",
  alternates: { canonical: "/ja", languages: { ko: "/", en: "/en", ja: "/ja" } },
};

export default function JapaneseHome() {
  return <div className="studio-home" lang="ja">
    <HomeHero locale="ja" />
    <WakppopSpotlight locale="ja" />
    <TitleFilm locale="ja" />
    <HomeOutro locale="ja" />
  </div>;
}
