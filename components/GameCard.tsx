import { wakppopPaths } from "@/lib/wakppop";
import Image from "next/image";
import Link from "next/link";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
type Game = { id: string; titleKr: string; descriptionKr: string; iconUrl: string; path?: string; appStoreUrl: string; playStoreUrl: string };
const posterSize: Record<string, [number, number]> = { "hangulpop-travel": [393, 852], wakppop: [320, 569], younggwibang: [444, 784], hangulpop: [444, 789], "japanese-pop": [444, 961] };
const presentation: Record<string, { theme: string; category: string; headline: string; screen: string; word: string }> = {
  "hanja-explorer": { theme: "mint", category: "LEARN / 한자 학습", headline: "하루 5분,\n한자가 쌓입니다.", screen: "/screens/hanja.jpg", word: "學" },
  wakppop: { theme: "pink", category: "RELAX / ASMR 놀이터", headline: "톡, 바삭, 말랑.\n손끝으로 쉬어 가요.", screen: "/screens/wakppop/collection-260-ko.webp", word: "pop!" },
  "color-sense": { theme: "peach", category: "PLAY / 고양이 컬러 퍼즐", headline: "다른 색 한 마리,\n찾아볼 고양?", screen: "/screens/cats-puzzle-v2.webp", word: "meow" },
  hangulpop: { theme: "lavender", category: "PLAY / 게임으로 배우는 한국어", headline: "쉬운 한국어,\n재미있는 게임.", screen: "/screens/hangul-pop-home-ko-v2.jpg", word: "안녕" },
  younggwibang: { theme: "hitel", category: "QUIZ / 이모지 영화퀴즈", headline: "이모지 세 개,\n무슨 영화일까?", screen: "/screens/younggwibang-home.jpg", word: "quiz" },
  "japanese-pop": { theme: "rose", category: "TRAVEL / 여행 일본어", headline: "일본에서 보내는\n첫 번째 여행.", screen: "/screens/japanese-pop-home.jpg", word: "旅" },
  "hangulpop-travel": { theme: "mint", category: "TRAVEL / 여행 한국어", headline: "한국 여행에서\n바로 쓰는 한국어.", screen: "/screens/hangul-pop-travel.jpg", word: "여행" },
  gachapop: { theme: "lime", category: "COLLECT / 캡슐 뽑기 수집", headline: "두근두근 캡슐 속,\n오늘의 친구는?", screen: "/screens/gachapop.jpg", word: "gacha" },
};
function StoreIcon({ apple = false }: { apple?: boolean }) {
  return apple ? <FaApple className="store-brand-icon" aria-hidden="true" /> : <FaGooglePlay className="store-brand-icon" aria-hidden="true" />;
}
export default function GameCard({ game, locale = "ko" }: { game: Game; locale?: "ko" | "en" }) {
  const en = locale === "en";
  const englishPresentation: Record<string, { category: string; headline: string }> = {
    "hanja-explorer": { category: "LEARN / DAILY HANJA", headline: "Five minutes,\na little more Hanja." },
    wakppop: { category: "RELAX / ASMR PLAYGROUND", headline: "Tap. Crunch. Squish.\nTake a little break." },
    "color-sense": { category: "PLAY / CAT COLOR PUZZLE", headline: "One different cat.\nCan you spot it?" },
    "hangulpop-travel": { category: "TRAVEL / PRACTICAL KOREAN", headline: "Korean for\nyour next trip." },
    gachapop: { category: "COLLECT / CAPSULE TOYS", headline: "A little surprise.\nWho will you find?" },
    hangulpop: { category: "PLAY / KOREAN THROUGH GAMES", headline: "Easy Korean.\nFun games." },
    "japanese-pop": { category: "TRAVEL / JAPANESE FOR TRIPS", headline: "Your first trip\nto Japan." },
  };
  const design = { ...presentation[game.id], ...(en ? englishPresentation[game.id] : {}), ...(en && game.id === "hangulpop" ? { screen: "/screens/hangul-pop-home-en-v2.jpg" } : {}), ...(en && game.id === "wakppop" ? { screen: "/screens/wakppop/collection-260-en.webp" } : {}) };
  return (
    <article className={`portfolio-card theme-${design.theme}`}>
      <div className="game-art">
        <span className="game-art-word" aria-hidden="true">{design.word}</span>
        <span className="game-category">{design.category}</span>
        <h3 className="game-art-headline">{design.headline.split("\n").map((line, i) => <span key={i}>{line}</span>)}</h3>
        <div className="game-poster"><Image src={design.screen} alt={`${game.titleKr} ${en ? "app screenshot" : "실제 앱 화면"}`} width={(posterSize[game.id] ?? [320, 480])[0]} height={(posterSize[game.id] ?? [320, 480])[1]} sizes="(max-width: 600px) 140px, 190px" /></div>
        <div className="game-art-icon"><Image src={game.iconUrl} alt="" width={96} height={96} sizes="96px" /></div>
        <span className="art-circle" aria-hidden="true" />
      </div>
      <div className="game-info">
        <div className="game-name-row"><h4>{game.path ? <Link href={game.path}>{game.titleKr}</Link> : game.titleKr}</h4>{game.path && <Link href={game.path} className="game-detail-link" aria-label={en ? `More about ${game.titleKr}` : `${game.titleKr} 자세히 보기`}><ArrowUpRight size={19} strokeWidth={1.8} aria-hidden="true" /></Link>}</div>
        <p>{game.descriptionKr}</p>
        {game.id === "wakppop" && <Link href={wakppopPaths.ja} hrefLang="ja" lang="ja" className="text-link">日本語で見る <ArrowUpRight aria-hidden="true" /></Link>}
        {!en && game.id === "hangulpop" && <>
          <ul className="game-tags">{["우리 동네 생활 대화", "생활 게임 6종", "마이룸 꾸미기"].map(item => <li key={item}>{item}</li>)}</ul>
          <p className="game-note">786일차까지 모든 장면 레슨이 열려 있어요. 홈 대화는 하루 5개까지 무료이며, 프리미엄은 무제한·광고 없이 이용할 수 있어요.</p>
        </>}
        {game.id === "hangulpop-travel" && <p className="game-note">{en ? "iOS · Android 1.0.8 · Dec 9 update: compact lesson layout, one-tap speaking, and updated scene art." : "iOS · Android 1.0.8 · 12월 9일 업데이트: 컴팩트한 학습 화면, 한 번 눌러 말하기, 장면 그림 개선"}</p>}
        {!en && game.id === "japanese-pop" && <ul className="game-tags">{["12개 지역 100개 여행", "히라가나·가타카나", "미니게임 20종"].map(item => <li key={item}>{item}</li>)}</ul>}
        {!en && game.id === "younggwibang" && <ul className="game-tags">{["영화 1,000편", "7가지 힌트", "포포·코니 키우기"].map(item => <li key={item}>{item}</li>)}</ul>}
        {!game.appStoreUrl && !game.playStoreUrl ? <div className="store-links"><span className="store-coming">{en ? "Coming soon" : "출시 준비 중"}</span></div> : <div className="store-links">
          {game.appStoreUrl && <a href={game.appStoreUrl} target="_blank" rel="noopener noreferrer" aria-label={en ? `Download ${game.titleKr} on the App Store` : `${game.titleKr} App Store에서 다운로드`}><StoreIcon apple /> App Store <span><ArrowUpRight aria-hidden="true" /></span></a>}
          {game.playStoreUrl && <a href={game.playStoreUrl} target="_blank" rel="noopener noreferrer" aria-label={en ? `Get ${game.titleKr} on Google Play` : `${game.titleKr} Google Play에서 다운로드`}><StoreIcon /> Google Play <span><ArrowUpRight aria-hidden="true" /></span></a>}
        </div>}
      </div>
    </article>
  );
}
