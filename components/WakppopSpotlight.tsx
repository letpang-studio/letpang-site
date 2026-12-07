import Image from "next/image";
import Link from "next/link";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import { homeCopy, storeUrls, type Locale } from "@/lib/home-copy";
import { SITE } from "@/lib/site";
import styles from "./WakppopSpotlight.module.css";

const NAME: Record<Locale, string> = { ko: "왁뿌팝", en: "Wakppop", ja: "ワップポップ" };

/** 홈 첫 화면 바로 아래, 대표 게임 왁뿌팝을 받게 하는 구역 */
export default function WakppopSpotlight({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  const url = storeUrls(locale, SITE.games.wakppop.appStoreUrl, SITE.games.wakppop.playStoreUrl);
  return (
    <section className={styles.spot} id="wakppop" aria-labelledby="wakppop-heading">
      <p className={styles.eyebrow}>{c.spotEyebrow}</p>
      <h2 id="wakppop-heading">{c.spotTitle[0]}<br />{c.spotTitle[1]}</h2>
      <div className={styles.actions}>
        <a className="button button-dark" href={url.appStore} target="_blank" rel="noopener noreferrer" aria-label={`${NAME[locale]} App Store`}><FaApple aria-hidden="true" /> App Store</a>
        <a className="button button-dark" href={url.play} target="_blank" rel="noopener noreferrer" aria-label={`${NAME[locale]} Google Play`}><FaGooglePlay aria-hidden="true" /> Google Play</a>
        <Link className="text-link" href={c.spotMoreHref}>{c.spotMore}</Link>
      </div>
      <div className={styles.ball} aria-hidden="true"><Image src="/home/ball-real-perlite-lavender.webp" alt="" width={480} height={480} sizes="(max-width: 600px) 70vw, 420px" /></div>
    </section>
  );
}
