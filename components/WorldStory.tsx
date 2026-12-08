import Image from "next/image";
import type { Locale } from "@/lib/home-copy";
import styles from "./WorldStory.module.css";

/** 세계관: 한 화면에 한 문장씩, 이야기를 조금씩 보탠다. 새 이야기는 scenes 뒤에 이어 붙인다 */
const copy: Record<Locale, { chapter: string; lines: string[][]; next: string }> = {
  ko: { chapter: "첫 번째 이야기", lines: [["불이 꺼지면,"], ["책상 위 작은 것들이", "눈을 떠요."], ["글자를 좋아하는 아이도,", "말랑한 아이도,", "그냥 구경하는 고양이도 있어요."], ["우리는 가끔", "문을 열어 둬요."]], next: "다음 이야기는 곧." },
  en: { chapter: "Chapter one", lines: [["When the lights go out,"], ["the little things on the desk", "open their eyes."], ["Some love letters,", "some are squishy,", "and one cat just watches."], ["Now and then,", "we leave the door open."]], next: "More, soon." },
  ja: { chapter: "第一話", lines: [["灯りが消えると、"], ["机の上の小さなものたちが", "目を覚まします。"], ["文字が好きな子も、", "やわらかい子も、", "ただ眺めている猫もいます。"], ["わたしたちは、ときどき", "扉を開けておきます。"]], next: "つづきは、また今度。" },
};
const art: string[][] = [
  ["/home/film/title-film-poster.jpg"],
  ["/home/hanja.webp", "/home/hangul.webp", "/home/japanese.webp"],
  ["/home/hangul-side.webp", "/home/squishy-studio-20261025--strawberry-bunny.webp", "/home/cat.webp"],
  ["/home/ball-real-perlite-lavender.webp"],
];

export default function WorldStory({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <article className={styles.story}>
      {c.lines.map((line, i) => {
        const Tag = i === 0 ? "h1" : "h2";
        return (
          <section className={styles.scene} key={i}>
            {i === 0 && <p className={styles.chapter}>{c.chapter}</p>}
            <div className={i === 0 ? styles.photo : styles.cast}>
              {art[i].map((src) => <Image key={src} src={src} alt="" width={i === 0 ? 720 : 360} height={i === 0 ? 960 : 360} />)}
            </div>
            <Tag>{line.map((t, n) => <span key={n}>{t}</span>)}</Tag>
          </section>
        );
      })}
      <p className={styles.next}>{c.next}</p>
    </article>
  );
}
