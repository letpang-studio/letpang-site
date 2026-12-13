import Image from "next/image";
import Link from "next/link";
import { FaThreads, FaYoutube } from "react-icons/fa6";
import { homeCopy, type Locale } from "@/lib/home-copy";
import { SITE } from "@/lib/site";
import { englishGames } from "@/lib/english-games";
import styles from "./HomeOutro.module.css";

// [그림, 왼쪽 위치 %, 바닥에서 높이 %]: 언덕 능선을 따라 세운다
const CROWD: [string, number, number][] = [["hangul", 8, 0], ["travel", 20, 14], ["japanese", 32, 6], ["cat", 57, 26], ["gacha", 70, 34], ["hanja", 83, 22]];
// 방의 소품들: 캐릭터 사이에 가만히 서 있는다
const PROPS: [string, number, number][] = [["room-rabbit", 43.5, 12], ["room-slime", 50, 17], ["room-panda", 93, 28]];
const KO_GAMES: [string, string][] = [["한글팝", "/games/hangulpop"], ["일어팝", "/games/japanese-pop"], ["한글팝 트래블", "/games/hangulpop-travel"], ["한자팝", "/games/hanja-explorer"], ["영퀴방", "/games/younggwibang"], ["왁뿌팝", "/games/wakppop"], ["가챠팝", "/games/gachapop"], ["컬러냥", "/games/color-sense"], ["무지개다리", "/games/dasi-uri"]];
const JA_TITLES = ["ハングルポップ", "ハングルポップ トラベル", "漢字ポップ", "ワップポップ", "ガチャポップ", "カラーセンス"];
const T = {
  ko: { about: "소개", support: "고객지원", docs: "렛팡독스", privacy: "개인정보 처리방침", terms: "이용약관", games: "렛팡 게임" },
  en: { about: "About", support: "Support", docs: "Letpang Docs", privacy: "Privacy policy", terms: "Terms of use", games: "Letpang games" },
  ja: { about: "紹介", support: "サポート", docs: "Letpang Docs", privacy: "プライバシーポリシー（英語）", terms: "利用規約（英語）", games: "レットパンのゲーム" },
};

/** 한국어는 게임 페이지로, 그 밖의 언어는 페이지가 있으면 그곳으로 없으면 스토어로 보낸다. */
export function gameLinks(locale: Locale): [string, string][] {
  if (locale === "ko") return KO_GAMES;
  return englishGames.map((g, i) => {
    const name = locale === "ja" ? JA_TITLES[i] : g.title;
    if (g.id === "wakppop") return [name, `/${locale}/games/wakppop`];
    if (locale === "en" && g.path) return [name, g.path];
    return [name, locale === "ja" ? g.appStoreUrl.replace(/\/\w{2}\/app\//, "/jp/app/") : g.appStoreUrl];
  });
}

/** 홈의 맺음과 바닥글: 첫 화면과 같은 언덕 배경. 하늘에 한마디, 언덕 위에 캐릭터, 모래 언덕에 바닥글 */
export default function HomeOutro({ locale }: { locale: Locale }) {
  const t = T[locale];
  const base = locale === "ko" ? "" : `/${locale}`;
  const legal = locale === "ja" ? "/en" : base;
  return (
    <footer className={styles.outro}>
      <div className={styles.sky}>
      <Image className={styles.bg} src="/home/bg-hills.webp" alt="" fill sizes="(max-width: 760px) 300vw, 100vw" />
      <div className={styles.say}>
        <h2>{homeCopy[locale].outroTitle}</h2>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </div>
      <div className={styles.crowd} aria-hidden="true">
        {CROWD.map(([name, x, y], i) => <Image key={name} src={`/home/${name}.webp`} alt="" width={224} height={224} sizes="112px" style={{ left: `${x}%`, bottom: `${y}%`, animationDelay: `${-i * .45}s` }} />)}
        {PROPS.map(([name, x, y]) => <Image key={name} className={styles.still} src={`/home/${name}.webp`} alt="" width={160} height={160} sizes="80px" style={{ left: `min(${x}%, calc(100% - 48px))`, bottom: `${y}%` }} />)}
      </div>
      </div>
      <div className={styles.info}>
        <div className={styles.me}>
          <Image src="/art/letpang-logo-v3.webp" alt={SITE.name} width={696} height={237} className={styles.logo} />
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <div className={styles.sns}>
            <a href="https://www.youtube.com/@letpang" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube aria-hidden="true" /></a>
            <a href="https://www.threads.com/@let.pang" target="_blank" rel="noopener noreferrer" aria-label="Threads"><FaThreads aria-hidden="true" /></a>
          </div>
        </div>
        <nav className={styles.col}><Link href={`${base}/studio`}>{t.about}</Link><Link href={`${base}/support`}>{t.support}</Link><a href="https://tools.letpang.com" target="_blank" rel="noopener noreferrer">{t.docs}</a></nav>
        <nav className={styles.col}><Link href={`${legal}/privacy`}>{t.privacy}</Link><Link href={`${legal}/terms`}>{t.terms}</Link></nav>
        <nav className={styles.games} id="games" aria-label={t.games}>
          {gameLinks(locale).map(([name, href]) => href.startsWith("/") ? <Link key={name} href={href}>{name}</Link> : <a key={name} href={href} target="_blank" rel="noopener noreferrer">{name}</a>)}
        </nav>
      </div>
    </footer>
  );
}
