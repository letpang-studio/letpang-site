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
    body: ["불이 꺼지면 책상 위 작은 것들이 눈을 떠요. 우리는 그 애들이 노는 걸 지켜보다가 게임으로 옮겨 적습니다.", "깨 보고, 뽑아 보고, 맞혀 보고. 대단한 건 없는데 자꾸 손이 가요."],
    values: [["설명서는 없어요", "눌러 보면 알아요."], ["져도 괜찮아요", "어차피 내일 또 놀 거니까."], ["혼자 와도 돼요", "여기엔 늘 누가 있어요."]],
    games: "게임 보러 가기", world: "세계관",
  },
  en: {
    alt: "The letpang logo shaped from soft, colourful letters", title: "Let’s play. Pang!",
    lead: ["Letpang is ", ": a call to a friend, “Let’s play. Pang!”"],
    body: ["When the lights go out, the little things on the desk open their eyes. We watch them play, then write it down as games.", "Crack one, pull one, guess one. Nothing grand, yet your hand keeps coming back."],
    values: [["No manual", "Tap it and you’ll know."], ["Losing is fine", "We’re playing again tomorrow anyway."], ["Come alone", "Someone’s always here."]],
    games: "See the games", world: "World",
  },
  ja: {
    alt: "やわらかい色とりどりの文字で作った letpang のロゴ", title: "いっしょに遊ぼう、パン！",
    lead: ["レットパンは ", "、「いっしょに遊ぼう、パン！」と友だちを呼ぶ言葉です。"],
    body: ["明かりが消えると、机の上の小さなものたちが目を覚まします。わたしたちはその遊びをながめて、ゲームに書きうつします。", "割ってみて、引いてみて、当ててみて。たいしたことはないのに、つい手がのびます。"],
    values: [["説明書はありません", "押してみればわかります。"], ["負けても大丈夫", "どうせ明日も遊ぶから。"], ["ひとりで来てもいい", "ここにはいつもだれかがいます。"]],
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
