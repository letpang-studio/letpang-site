import Image from "next/image";
import type { Locale } from "@/lib/home-copy";
import styles from "./WorldStory.module.css";

/** 세계관: 한 화면에 한 문장씩, 이야기를 조금씩 보탠다. 새 이야기는 장면을 뒤에 이어 붙인다 */
const copy: Record<Locale, { chapter: string; lines: string[][]; next: string }> = {
  ko: { chapter: "첫 번째 이야기", lines: [["불이 꺼지면,"], ["책상 위 작은 것들이", "눈을 떠요."], ["글자를 좋아하는 아이도,", "말랑한 아이도,", "그냥 구경하는 고양이도 있어요."], ["우리는 가끔", "문을 열어 둬요."]], next: "다음 이야기는 곧." },
  en: { chapter: "Chapter one", lines: [["When the lights go out,"], ["the little things on the desk", "open their eyes."], ["Some love letters,", "some are squishy,", "and one cat just watches."], ["Now and then,", "we leave the door open."]], next: "More, soon." },
  ja: { chapter: "第一話", lines: [["灯りが消えると、"], ["机の上の小さなものたちが", "目を覚まします。"], ["文字が好きな子も、", "やわらかい子も、", "ただ眺めている猫もいます。"], ["わたしたちは、ときどき", "扉を開けておきます。"]], next: "つづきは、また今度。" },
};
const sleepers = ["hanja", "hangul", "japanese"];
const friends = ["/home/hangul-side.webp", "/home/squishy-studio-20261025--strawberry-bunny.webp", "/home/cat.webp"];
const Lines = ({ t }: { t: string[] }) => <>{t.map((s, n) => <span key={n}>{s}</span>)}</>;

export default function WorldStory({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <article className={styles.story}>
      <div className={styles.dust} aria-hidden="true" />
      {/* 1. 스탠드 불빛이 깜빡이다, 내려가면 꺼진다 */}
      <section className={`${styles.scene} ${styles.lamp}`}>
        <p className={styles.chapter}>{c.chapter}</p>
        <div className={styles.photo}><Image src="/home/film/title-film-poster.jpg" alt="" width={720} height={960} priority /></div>
        <h1><Lines t={c.lines[0]} /></h1>
      </section>
      {/* 2. 감고 있던 눈을 하나씩 뜬다 */}
      <section className={`${styles.scene} ${styles.wake}`}>
        <div className={styles.cast}>
          {sleepers.map((n) => <i key={n}><Image src={`/home/${n}-blink.webp`} alt="" width={360} height={360} /><Image className={styles.open} src={`/home/${n}.webp`} alt="" width={360} height={360} /></i>)}
        </div>
        <h2><Lines t={c.lines[1]} /></h2>
      </section>
      {/* 3. 문장 한 줄에 친구 하나씩 톡 튀어나온다 */}
      <section className={`${styles.scene} ${styles.pop}`}>
        <div className={styles.cast}>
          {friends.map((src) => <i key={src}><Image src={src} alt="" width={360} height={360} /></i>)}
        </div>
        <h2><Lines t={c.lines[2]} /></h2>
      </section>
      {/* 4. 문틈으로 빛이 새어 나오듯 공 뒤가 밝아진다 */}
      <section className={`${styles.scene} ${styles.door}`}>
        <div className={styles.cast}><i><Image src="/home/ball-real-perlite-lavender.webp" alt="" width={360} height={360} /></i></div>
        <h2><Lines t={c.lines[3]} /></h2>
      </section>
      <p className={styles.next}>{c.next}</p>
    </article>
  );
}
