"use client";
import { useEffect, useRef } from "react";
import { startScene } from "@/lib/home-scene/engine";
import { WIDE } from "@/lib/home-scene/cast";
import styles from "./HomeHero.module.css";

/** 홈 첫 화면의 움직이는 캐릭터들. 장식이므로 화면 낭독기에는 숨긴다. */
export default function HomeScene() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return startScene(ref.current!, WIDE, { still });
  }, []);
  return <div ref={ref} className={styles.stage} aria-hidden="true" />;
}
