"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { FaVolumeHigh, FaVolumeXmark } from "react-icons/fa6";
import type { Locale } from "@/lib/home-copy";
import styles from "./WorldStory.module.css";

/** 세계관: 화면을 채우는 영상 하나. 끝나면 한마디와, 아직 닫혀 있는 서랍들이 남는다 */
const copy: Record<Locale, { chapter: string; line: string; next: string; soundOn: string; soundOff: string }> = {
  ko: { chapter: "첫 번째 기억", line: "아직, 여기 있어요.", next: "다음 서랍은 곧 열려요.", soundOn: "소리 켜기", soundOff: "소리 끄기" },
  en: { chapter: "The first memory", line: "Still here.", next: "The next drawer opens soon.", soundOn: "Sound on", soundOff: "Sound off" },
  ja: { chapter: "ひとつめの記憶", line: "まだ、ここにいます。", next: "つぎの引き出しは、もうすぐ。", soundOn: "音を出す", soundOff: "音を消す" },
};

export default function WorldStory({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const film = useRef<HTMLVideoElement>(null);
  const glow = useRef<HTMLVideoElement>(null);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(true);
  const replay = () => {
    for (const v of [film.current, glow.current]) if (v) { v.currentTime = 0; void v.play(); }
    setEnded(false);
  };
  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    // 소리를 켠 채 둘째 서랍(왁뿌팝)으로 가면 거기서도 소리가 켜져 있게 기억해 둔다
    try { sessionStorage.setItem("letpang-sound", next ? "off" : "on"); } catch {}
    if (film.current) film.current.muted = next;
    if (ended && !next) replay();
  };
  return (
    <article className={`${styles.stage} ${ended ? styles.ended : ""}`}>
      <video ref={glow} className={styles.glow} src="/home/film/childhood-film-blur.mp4" autoPlay muted playsInline aria-hidden="true" />
      <video ref={film} className={styles.film} src="/home/film/childhood-film.mp4" poster="/home/film/childhood-film-poster.jpg" autoPlay muted playsInline preload="auto" onEnded={() => setEnded(true)} onClick={() => ended && replay()} />
      <div className={styles.dust} aria-hidden="true" />
      <p className={styles.chapter}>{c.chapter}</p>
      <button type="button" className={styles.sound} onClick={toggleSound} aria-label={muted ? c.soundOn : c.soundOff}>{muted ? <FaVolumeXmark aria-hidden="true" /> : <FaVolumeHigh aria-hidden="true" />}</button>
      <div className={styles.after}>
        <h1>{c.line}</h1>
        <div className={styles.drawers}>
          <i className={styles.lit} aria-hidden="true" />
          {/* 둘째 서랍: 왁뿌팝. 한국어 서랍 페이지만 있어서 한국어에서만 열린다. 1편은 방금 봤으니 서랍부터 */}
          {locale === "ko" ? <Link className={`${styles.lit} ${styles.open}`} href="/games/wakppop?from=about" aria-label="둘째 서랍, 왁뿌팝"><span className={styles.tag} aria-hidden="true">왁뿌팝</span></Link> : <i aria-hidden="true" />}
          <i aria-hidden="true" /><i aria-hidden="true" />
        </div>
        {/* 한국어는 둘째 서랍이 열려 있으니, 그 서랍으로 가는 한 줄. 다른 언어는 아직 "곧 열려요" */}
        {locale === "ko" ? <p><Link className={styles.nextLink} href="/games/wakppop?from=about">두 번째 서랍이 열려 있어요 →</Link></p> : <p>{c.next}</p>}
      </div>
    </article>
  );
}
