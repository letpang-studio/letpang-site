import { homeCopy, type Locale } from "@/lib/home-copy";
import styles from "./TitleFilm.module.css";

/** 타이틀 영상: 어두운 바탕에 번진 영상, 그 위에 가장자리가 부드러운 영상 창과 한마디 */
export default function TitleFilm({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  return (
    <section className={styles.film} aria-labelledby="film-heading">
      <video className={styles.glow} src="/home/film/title-film-blur.mp4" autoPlay muted loop playsInline aria-hidden="true" />
      <div className={styles.wrap}>
        <video className={styles.win} src="/home/film/title-film.mp4" poster="/home/film/title-film-poster.jpg" autoPlay muted loop playsInline preload="metadata" />
        <div>
          <p className={styles.kick}>letpang</p>
          <h2 id="film-heading">{c.filmTitle[0]}<br />{c.filmTitle[1]}</h2>
          <a className={styles.more} href="#games">{c.filmMore}</a>
        </div>
      </div>
    </section>
  );
}
