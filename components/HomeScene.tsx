"use client";
import { useEffect, useRef } from "react";
import { startScene } from "@/lib/home-scene/engine";
import { NARROW, WIDE, stillCast } from "@/lib/home-scene/cast";
import styles from "./HomeHero.module.css";

/** 홈 첫 화면의 움직이는 캐릭터들. 장식이므로 화면 낭독기에는 숨긴다. */
export default function HomeScene() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 760px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stop = () => {};
    const cast = () => narrow.matches ? NARROW : WIDE;
    const start = () => { stop(); stop = startScene(ref.current!, still ? stillCast(cast()) : cast(), { still }); };
    start();
    narrow.addEventListener("change", start);   // 화면 폭이 경계를 넘으면 배치를 바꿔 다시 시작
    return () => { narrow.removeEventListener("change", start); stop(); };
  }, []);
  return <div ref={ref} className={styles.stage} aria-hidden="true" />;
}
