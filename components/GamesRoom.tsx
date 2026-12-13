"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/home-copy";
import styles from "./GamesRoom.module.css";

// 방 그림 속 자리(머리 바로 위): [왼쪽 %, 위 %, 누를 수 있는 폭 %, 높이 %]. 그림(16:9) 기준이라 화면 크기가 달라도 어긋나지 않는다
const SPOTS: Record<string, [number, number, number, number]> = {
  hangul: [33.9, 28.6, 5, 6], hanja: [32.4, 42.6, 5, 6], japanese: [33.7, 55.6, 5, 6], travel: [79.4, 62.4, 7, 21], movie: [55.8, 63.4, 11, 13],
  wax: [44, 48, 5.5, 8.5], gacha: [7.1, 47.4, 10.5, 30], color: [32.5, 69, 13, 22], rainbow: [16.3, 47.6, 7.5, 19],
};
// HomeOutro의 gameLinks가 돌려주는 순서와 같다
const ORDER = {
  ko: ["hangul", "japanese", "travel", "hanja", "movie", "wax", "gacha", "color", "rainbow"],
  other: ["hangul", "travel", "hanja", "wax", "gacha", "color"],
};
const HINT = { ko: "방 안의 친구를 눌러 보세요.", en: "Tap a friend in the room.", ja: "部屋の友だちをタップしてね。" };
const SWIPE = { ko: "옆으로 넘기면 방이 더 보여요.", en: "Swipe sideways to see more of the room.", ja: "横にスワイプすると部屋がもっと見えます。" };
const TITLE = { ko: "게임", en: "Games", ja: "ゲーム" };

/** '게임' 메뉴: 불 꺼진 방 한 장. 물건이나 친구를 누르면 그 게임으로 간다 */
export default function GamesRoom({ locale, links }: { locale: Locale; links: [string, string][] }) {
  const router = useRouter();
  const scroller = useRef<HTMLDivElement>(null);
  const [looking, setLooking] = useState(false);
  const keys = locale === "ko" ? ORDER.ko : ORDER.other;

  // 좁은 화면에서는 그림이 옆으로 길다: 가운데에서 시작한다
  useEffect(() => { const el = scroller.current; if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; }, []);

  // 영퀴방: 소파의 두 친구가 이쪽을 돌아본 뒤에 넘어간다
  const lookBack = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    if (looking) return;
    setLooking(true);
    setTimeout(() => router.push(href), 1500);
  };

  return (
    <section className={styles.stage}>
      <h1 className={styles.title}>{TITLE[locale]}</h1>
      <div className={styles.scroller} ref={scroller}>
        <div className={styles.room}>
          <Image src="/games-room/room.webp" alt="" fill priority sizes="(max-aspect-ratio: 16/9) 178svh, 100vw" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={`${styles.lookBack} ${looking ? styles.on : ""}`} src="/games-room/look-back.webp" alt="" />
          {links.map(([name, href], i) => {
            const key = keys[i], at = SPOTS[key];
            if (!at) return null;
            const style = { left: `${at[0]}%`, top: `${at[1]}%`, "--w": at[2], "--h": at[3] } as React.CSSProperties;
            const inner = <><i aria-hidden="true" /><span>{name}</span></>;
            if (!href.startsWith("/")) return <a key={key} className={styles.spot} style={style} href={href} target="_blank" rel="noopener noreferrer">{inner}</a>;
            return <Link key={key} className={styles.spot} style={style} href={href} onClick={key === "movie" ? (e) => lookBack(e, href) : undefined}>{inner}</Link>;
          })}
        </div>
      </div>
      <p className={styles.hint}>{HINT[locale]}<small>{SWIPE[locale]}</small></p>
    </section>
  );
}
