import Image from "next/image";
import Link from "next/link";
import DasiUriCard from "@/components/DasiUriCard";
import HomeHero from "@/components/HomeHero";
import WakppopSpotlight from "@/components/WakppopSpotlight";
import { englishGames } from "@/lib/english-games";

export const metadata = {
  title: "レットパンスタジオ",
  description: "韓国語学習、ASMR、キャラクター収集。レットパンスタジオのスマートフォン向けゲームとアプリをご紹介します。",
  alternates: { canonical: "/ja", languages: { ko: "/", en: "/en", ja: "/ja" } },
};

const titles = ["ハングルポップ", "ハングルポップ トラベル", "漢字ポップ", "ワップポップ", "ガチャポップ", "カラーセンス"];
const descriptions = [
  "日常会話を聞いて、韓国語の文づくりや発音を練習できます。",
  "空港やカフェで使う韓国語を練習し、ハングルの名刺も作れます。",
  "クイズやミニゲームで漢字の読み方と意味を学べます。",
  "ワックスボールを割ったり、スライムを伸ばしたりしてASMRを楽しめます。",
  "カプセルを開けて、かわいいキャラクターを集めましょう。",
  "色の違う猫を見つけるパズルゲームです。",
];

export default function JapaneseHome() {
  return <div className="studio-home" lang="ja">
    <HomeHero locale="ja" />
    <WakppopSpotlight locale="ja" />
    <section className="portfolio-section" id="games">
      <div className="section-heading"><h2>ゲーム・アプリ</h2></div>
      <div className="portfolio-grid">{englishGames.map((game, index) => <article key={game.id} className="portfolio-card">
        <div className="game-info">
          <Image src={game.iconUrl} alt="" width={72} height={72} style={{ borderRadius: 16 }} />
          <h3>{titles[index]}</h3><p>{descriptions[index]}</p>
          {game.id === "wakppop" && <Link href="/ja/games/wakppop" className="text-link">詳しく見る</Link>}
          <div className="store-links">
            {game.appStoreUrl && <a href={game.appStoreUrl.replace(/\/\w{2}\/app\//, "/jp/app/")}>App Store</a>}
            {game.playStoreUrl && <a href={`${game.playStoreUrl}&hl=ja`}>Google Play</a>}
          </div>
        </div>
      </article>)}</div>
      <DasiUriCard locale="ja" />
    </section>
  </div>;
}
