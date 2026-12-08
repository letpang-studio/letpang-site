"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { homeCopy, type Locale } from "@/lib/home-copy";
import styles from "./WakppopSpotlight.module.css";

/** 홈 첫 화면 바로 아래. 왁뿌볼을 누르면 소리와 함께 깨지고, 로고를 잠깐 보여 준 뒤 새 공으로 돌아온다. */
export default function WakppopSpotlight({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  const video = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<"idle" | "playing" | "reset">("idle");
  const play = () => {
    const v = video.current;
    if (!v || state !== "idle") return;
    v.currentTime = 0; v.muted = false; setState("playing"); v.play();
  };
  const ended = () => setTimeout(() => {
    setState("reset");
    setTimeout(() => { if (video.current) video.current.currentTime = 0; setState("idle"); }, 550);
  }, 2600);
  return (
    <section className={styles.spot} id="wakppop" aria-labelledby="wakppop-heading">
      <p className={styles.eyebrow}>{c.spotEyebrow}</p>
      <h2 id="wakppop-heading">{c.spotTitle[0]}<br />{c.spotTitle[1]}</h2>
      <button type="button" className={`${styles.stage} ${styles[state] ?? ""}`} onClick={play} aria-label={c.spotEyebrow}>
        <video ref={video} src="/home/film/wakppu-pop.mp4" poster="/home/film/wakppu-pop-poster.jpg" playsInline preload="metadata" onEnded={ended} />
      </button>
      <p className={styles.more}><Link className="text-link" href={c.spotMoreHref}>{c.spotMore}</Link></p>
    </section>
  );
}
