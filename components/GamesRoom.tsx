"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/home-copy";
import { SITE } from "@/lib/site";
import styles from "./GamesRoom.module.css";

// 방 그림 속 자리(머리 바로 위): [왼쪽 %, 위 %, 누를 수 있는 폭 %, 높이 %]. 그림(16:9) 기준이라 화면 크기가 달라도 어긋나지 않는다
const SPOTS: Record<string, [number, number, number, number]> = {
  hangul: [33.9, 27.2, 5, 8], hanja: [32.4, 41.4, 5, 8], japanese: [33.7, 53.9, 5, 8], travel: [79.4, 62.4, 7, 21], movie: [55.8, 63.4, 11, 13],
  wax: [44, 48, 5.5, 8.5], gacha: [7.1, 47.4, 10.5, 30], color: [32.5, 69, 13, 22], rainbow: [16.3, 47.6, 7.5, 19],
};
// HomeOutro의 gameLinks가 돌려주는 순서와 같다
const ORDER = {
  ko: ["hangul", "japanese", "travel", "hanja", "movie", "wax", "gacha", "color", "rainbow"],
  other: ["hangul", "travel", "hanja", "wax", "gacha", "color", "movie", "japanese", "rainbow"],
};
// 다른 언어의 게임 목록에는 없지만 방에는 있는 세 친구: 스토어로 보낸다
const DASI_URI_STORE = "https://apps.apple.com/kr/app/id6834628794";
const EXTRA: Record<"en" | "ja", [string, string][]> = {
  en: [["Emoji Movie Quiz", SITE.games.younggwibang.playStoreUrl], ["Japanese Pop", SITE.games.japanesePop.appStoreUrl], ["Rainbow Bridge", DASI_URI_STORE]],
  ja: [["絵文字映画クイズ", SITE.games.younggwibang.playStoreUrl], ["Japanese Pop", SITE.games.japanesePop.appStoreUrl.replace("/kr/", "/jp/")], ["虹の橋", DASI_URI_STORE.replace("/kr/", "/jp/")]],
};
// 서랍 이야기가 있는 네 게임은 어느 언어에서든 그 서랍 페이지로 간다 (서랍 페이지는 한국어만 있다)
const DRAWER: Record<string, string> = { hangul: "/games/hangulpop", wax: "/games/wakppop", gacha: "/games/gachapop", color: "/games/color-sense" };
// 책꽂이의 글자 친구: 큰 그림에 묻히면 흐려져서, 원래 캐릭터 그림을 같은 자리에 따로 얹는다. [왼쪽 %, 위 %, 폭 %, 높이 %]
const FRIENDS: Record<string, number[]> = {"hangul": [30.892, 27.116, 5.43, 9.728], "hanja": [29.897, 41.569, 4.494, 8.052], "japanese": [31.115, 53.613, 4.813, 8.622]};
// 왁뿌볼 겉에 가는 금: 가끔 떨릴 때만 그 사이로 무지갯빛이 살짝 비친다
const CRACKS = ["M50 14 46 27 54 36 47 48 56 58 49 70 53 84", "M54 36 66 31 72 38", "M47 48 33 52 27 45", "M56 58 69 63 74 74", "M49 70 38 76"];
// 눌렀을 때 바뀌는 모습: 큰 그림의 같은 자리에 겹치는 조각. [파일, 왼쪽 %, 위 %, 폭 %, 높이 %]
const REACT: Record<string, [string, number, number, number, number]> = {
  movie: ["look-back", 46.51, 46.22, 19.26, 36.46], rainbow: ["react-kitten", 11.628, 41.992, 10.719, 26.693], color: ["react-color", 24.528, 65.755, 21.076, 27.344],
  travel: ["react-travel", 73.946, 58.268, 13.263, 28.32], gacha: ["react-gacha", 1.453, 45.898, 13.263, 32.878],
};
const HINT = { ko: "방 안의 친구를 눌러 보세요.", en: "Tap a friend in the room.", ja: "部屋の友だちをタップしてね。" };
const SWIPE = { ko: "옆으로 넘기면 방이 더 보여요.", en: "Swipe sideways to see more of the room.", ja: "横にスワイプすると部屋がもっと見えます。" };
const TITLE = { ko: "게임", en: "Games", ja: "ゲーム" };

/** '게임' 메뉴: 불 꺼진 방 한 장. 물건이나 친구를 누르면 그 게임으로 간다 */
export default function GamesRoom({ locale, links }: { locale: Locale; links: [string, string][] }) {
  const router = useRouter();
  const scroller = useRef<HTMLDivElement>(null);
  const [acting, setActing] = useState("");
  const keys = locale === "ko" ? ORDER.ko : ORDER.other;
  const all = locale === "ko" ? links : [...links, ...EXTRA[locale]];

  // 좁은 화면에서는 그림이 옆으로 길다: 가운데에서 시작한다
  useEffect(() => { const el = scroller.current; if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; }, []);

  // 누르면 그 친구가 제 몸짓을 한 번 하고 나서 넘어간다. 새 창으로 열리는 곳은 몸짓만 하고 제자리로 돌아온다
  const act = (e: React.MouseEvent, key: string, href: string) => {
    const inside = href.startsWith("/");
    if (inside) e.preventDefault();
    if (acting) return;
    setActing(key);
    setTimeout(() => (inside ? router.push(href) : setActing("")), key === "movie" ? 1500 : inside ? 1200 : 2200);
  };

  return (
    <section className={styles.stage}>
      <h1 className={styles.title}>{TITLE[locale]}</h1>
      <div className={styles.scroller} ref={scroller}>
        <div className={styles.room}>
          <Image src="/games-room/room.webp" alt="" fill priority sizes="(max-aspect-ratio: 16/9) 178svh, 100vw" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {Object.entries(REACT).map(([key, [file, l, t, w, h]]) => <img key={key} className={`${styles.react} ${styles[key]} ${acting === key ? styles.on : ""}`} src={`/games-room/${file}.webp`} alt="" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` }} />)}
          {Object.entries(FRIENDS).map(([name, [l, t, w, h]]) => <Image key={name} className={`${styles.friend} ${acting === name ? styles.jump : ""}`} src={`/home/${name}.webp`} alt="" width={720} height={720} sizes="(max-aspect-ratio: 16/9) 36svh, 20vw" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` }} />)}
          <div className={`${styles.ball} ${acting === "wax" ? styles.on : ""}`} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/games-room/ball.webp" alt="" />
            <svg viewBox="0 0 100 100">
              <defs><linearGradient id="room-rainbow" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff8ac4" /><stop offset=".25" stopColor="#ffe27a" /><stop offset=".5" stopColor="#9dffbf" /><stop offset=".75" stopColor="#7fd6ff" /><stop offset="1" stopColor="#c59bff" /></linearGradient></defs>
              {CRACKS.map((d) => <path key={d} d={d} />)}
            </svg>
          </div>
          {all.map(([name, link], i) => {
            const key = keys[i], at = SPOTS[key], href = DRAWER[key] ?? link;
            if (!at) return null;
            const style = { left: `${at[0]}%`, top: `${at[1]}%`, "--w": at[2], "--h": at[3] } as React.CSSProperties;
            const inner = <><i aria-hidden="true" /><span>{name}</span></>;
            if (!href.startsWith("/")) return <a key={key} className={styles.spot} style={style} href={href} target="_blank" rel="noopener noreferrer" onClick={(e) => act(e, key, href)}>{inner}</a>;
            return <Link key={key} className={styles.spot} style={style} href={href} onClick={(e) => act(e, key, href)}>{inner}</Link>;
          })}
        </div>
      </div>
      <p className={styles.hint}>{HINT[locale]}<small>{SWIPE[locale]}</small></p>
    </section>
  );
}
