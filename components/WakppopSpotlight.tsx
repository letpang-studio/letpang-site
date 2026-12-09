"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { homeCopy, type Locale } from "@/lib/home-copy";
import styles from "./WakppopSpotlight.module.css";

/** 홈 첫 화면 바로 아래. 왁뿌볼을 누르면 소리와 함께 깨지고, 로고를 잠깐 보여 준 뒤 새 공으로 돌아온다. */
export default function WakppopSpotlight({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  const video = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<"idle" | "playing" | "reset">("idle");
  // 빛이 샐 때 두 번에 한 번, 금 가는 소리를 아주 작게 낸다. 방문자가 페이지를 한 번이라도 누른 뒤에만, 볼이 화면에 보일 때만.
  const leak = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = leak.current;
    if (!el) return;
    let tick: HTMLAudioElement | undefined, count = 0, timer: ReturnType<typeof setTimeout> | undefined;
    const onIteration = () => {
      if (++count % 2) return;
      timer = setTimeout(() => {
        const box = el.getBoundingClientRect();
        if (!navigator.userActivation?.hasBeenActive || document.hidden || box.bottom < 0 || box.top > innerHeight || getComputedStyle(el).animationName === "none") return;
        if (!tick) { tick = new Audio("/home/film/wakppu-tick.mp3"); tick.volume = 0.15; }
        tick.currentTime = 0; void tick.play().catch(() => {});
      }, parseFloat(getComputedStyle(el).animationDuration) * 880);
    };
    el.addEventListener("animationiteration", onIteration);
    return () => { el.removeEventListener("animationiteration", onIteration); clearTimeout(timer); };
  }, []);
  const play = () => {
    const v = video.current;
    if (!v || state !== "idle") return;
    v.currentTime = 0; v.muted = false; setState("playing");
    // 일부 앱 내 브라우저는 소리 있는 재생을 거절한다. 그러면 소리 없이 다시 틀고, 그것도 안 되면 처음 상태로 돌아가 다시 누를 수 있게 한다.
    v.play()?.catch(() => { v.muted = true; v.play()?.catch(() => setState("idle")); });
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
        <svg ref={leak} className={styles.leak} viewBox="0 0 100 24" aria-hidden="true">
          <defs><linearGradient id="wakppu-leak"><stop offset="0" stopColor="#ff5fa2" /><stop offset=".25" stopColor="#ffb52e" /><stop offset=".5" stopColor="#2fd3a6" /><stop offset=".75" stopColor="#3d8bff" /><stop offset="1" stopColor="#9b5cff" /></linearGradient></defs>
          <polygon fill="url(#wakppu-leak)" points="0,16 14,11.5 24,17.25 38,8.05 50,14 63,7.05 76,13.25 88,9.5 100,13 88,10.5 76,14.75 63,8.95 50,16 38,9.95 24,18.75 14,12.5" />
          <polygon fill="url(#wakppu-leak)" points="38,9 44,3.2 45,3 39.5,10" />
        </svg>
      </button>
      <p className={styles.more}><Link className="text-link" href={c.spotMoreHref}>{c.spotMore}</Link></p>
    </section>
  );
}
