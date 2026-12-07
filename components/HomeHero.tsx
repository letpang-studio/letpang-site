import Image from "next/image";
import HomeScene from "./HomeScene";
import { homeCopy, type Locale } from "@/lib/home-copy";
import styles from "./HomeHero.module.css";

/** 홈 첫 화면: 말랑 언덕 배경, 움직이는 캐릭터들, 제목과 부제 */
export default function HomeHero({ locale }: { locale: Locale }) {
  const { title, sub } = homeCopy[locale];
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <Image className={styles.bg} src="/home/bg-hills.webp" alt="" fill priority sizes="100vw" />
      <HomeScene />
      <div className={styles.copy}>
        <h1 id="hero-heading">{title[0]}<br />{title[1]}</h1>
        <p>{sub}</p>
      </div>
    </section>
  );
}
