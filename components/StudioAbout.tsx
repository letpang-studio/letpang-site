import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import styles from "./StudioAbout.module.css";

type Locale = "ko" | "en" | "ja";

// 로고의 별을 테두리만 남긴 모양
const Star = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="-1 -1 26 26" aria-hidden="true">
    <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" />
  </svg>
);

const COPY = {
  ko: {
    alt: "말랑한 색색 글자로 빚은 letpang 로고", title: "같이 놀자, 팡!",
    lead: ["렛팡은 ", ", ‘같이 놀자, 팡!’ 하고 친구를 부르는 말입니다."],
    body: ["렛팡 스튜디오는 작고 따뜻한 게임을 만듭니다. 잠깐 쉬고, 조금 배우고, 누군가와 같이 웃을 수 있는 게임을요.", "오래 붙잡아 두는 게임보다 문득 다시 꺼내 보고 싶은 게임을 만들고 싶습니다."],
    values: [["작게", "한 손에, 잠깐의 틈에 들어오도록."], ["따뜻하게", "이기는 것보다 기분 좋게 끝나도록."], ["같이", "혼자 해도 누군가가 떠오르도록."]],
    games: "게임 보러 가기", world: "세계관",
  },
  en: {
    alt: "The letpang logo shaped from soft, colourful letters", title: "Let’s play. Pang!",
    lead: ["Letpang is ", ": a call to a friend, “Let’s play. Pang!”"],
    body: ["Letpang Studio makes small, warm games. Games for a short break, for learning a little, for laughing with someone.", "Not games that hold on to you, but games you want to take out again."],
    values: [["Small", "To fit in one hand, in a spare moment."], ["Warm", "To end feeling good, more than to win."], ["Together", "So someone comes to mind, even playing alone."]],
    games: "See the games", world: "World",
  },
  ja: {
    alt: "やわらかい色とりどりの文字で作った letpang のロゴ", title: "いっしょに遊ぼう、パン！",
    lead: ["レットパンは ", "、「いっしょに遊ぼう、パン！」と友だちを呼ぶ言葉です。"],
    body: ["レットパンスタジオは、小さくてあたたかいゲームを作ります。少し休んで、少し学んで、だれかといっしょに笑えるゲームを。", "長く引きとめるゲームより、ふとまた取り出したくなるゲームを作りたいと思っています。"],
    values: [["小さく", "片手に、ちょっとしたすきまに入るように。"], ["あたたかく", "勝つことより、気持ちよく終われるように。"], ["いっしょに", "ひとりで遊んでも、だれかを思い出すように。"]],
    games: "ゲームを見る", world: "世界観",
  },
};

export const studioMeta = (locale: Locale) => ({
  alternates: { canonical: `${locale === "ko" ? "" : `/${locale}`}/studio`, languages: { ko: "/studio", en: "/en/studio", ja: "/ja/studio", "x-default": "/en/studio" } },
  title: { ko: "스튜디오 소개", en: "About the studio", ja: "スタジオ紹介" }[locale],
  description: `${COPY[locale].lead[0]}Let Pang${COPY[locale].lead[1]}`,
});

/** 스튜디오 소개: 로고 그림을 깔고, 이름의 뜻과 만들고 싶은 게임을 짧게 */
export default function StudioAbout({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const base = locale === "ko" ? "" : `/${locale}`;
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <Image src="/art/letpang-end-frame.webp" alt={t.alt} width={1024} height={1024} priority className={styles.art} />
      </section>

      <section className={styles.body}>
        <Star className={styles.mark} />
        <h1>{t.title}</h1>
        <p className={styles.lead}>{t.lead[0]}<b>Let Pang</b>{t.lead[1]}</p>
        {t.body.map(p => <p key={p}>{p}</p>)}

        <ul className={styles.values}>
          {t.values.map(([name, text]) => (
            <li key={name}><Star /><strong>{name}</strong><span>{text}</span></li>
          ))}
        </ul>

        <nav className={styles.links}>
          <Link href={`${base}/games`}>{t.games}</Link>
          <Link href={`${base}/about`}>{t.world}</Link>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </nav>
      </section>

      <p className={styles.outline} aria-hidden="true">letpang<Star /></p>
    </div>
  );
}
