"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/home-copy";
import { SITE } from "@/lib/site";
import styles from "./GamesRoom.module.css";

// 방 그림 속 자리(머리 바로 위): [왼쪽 %, 위 %, 누를 수 있는 폭 %, 높이 %]. 그림(16:9) 기준이라 화면 크기가 달라도 어긋나지 않는다
const SPOTS: Record<string, [number, number, number, number]> = {
  hangul: [32.2, 27.9, 5, 9], hanja: [32.2, 40.8, 5, 9], japanese: [32.2, 55.3, 5, 8.5], travel: [79.4, 62.4, 7, 21], movie: [55.8, 63.4, 11, 13],
  wax: [44, 48, 5.5, 8.5], gacha: [7.1, 47.4, 10.5, 30], color: [32.5, 69, 13, 22], rainbow: [16.3, 47.6, 7.5, 19],
};
// 책장 세 친구와 그 아래 고양이는 위아래로 붙어 있다: 좁은 화면에서는 이름표를 머리에 바짝 붙여 윗칸 친구를 가리지 않게 한다
const NEAR = new Set(["hangul", "hanja", "japanese", "color"]);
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
// 친구들의 움직임: 같은 방에서 그 친구 하나만 자세를 바꿔 그린 장면에서, 실제로 달라진 부분만 오려 온 조각(바깥은 투명).
// 배경 그림은 건드리지 않으니 친구만 움직여 보인다. [왼쪽 %, 위 %, 폭 %, 높이 %]
const SCENES: Record<string, number[]> = {
  hangul: [29.124, 27.214, 6.25, 9.635], hanja: [29.124, 40.039, 6.25, 9.603], japanese: [29.124, 53.841, 6.25, 8.626],
  rainbow: [18.441, 59.082, 4.778, 7.487], gacha: [3.07, 51.921, 8.376, 12.272], color: [25.945, 65.885, 13.1, 24.837],
  travel: [75.454, 61.491, 8.176, 12.956], wax: [41.061, 46.875, 5.996, 10.742], movie: [48.71, 63.021, 14.771, 12.5],
};
const HINT = { ko: "친구를 누르면 움직이고, 이름표를 누르면 게임으로 가요.", en: "Tap a friend to see it move. Tap a name to open its game.", ja: "友だちをタップすると動きます。名前をタップするとゲームへ。" };
const SWIPE = { ko: "옆으로 넘기면 방이 더 보여요.", en: "Swipe sideways to see more of the room.", ja: "横にスワイプすると部屋がもっと見えます。" };
const TITLE = { ko: "놀이방", en: "Playroom", ja: "あそび部屋" };

/** '게임' 메뉴: 불 꺼진 방 한 장. 친구를 누르면 움직이고, 이름표를 누르면 그 게임으로 간다 */
export default function GamesRoom({ locale, links }: { locale: Locale; links: [string, string][] }) {
  const scroller = useRef<HTMLDivElement>(null);
  // 지금 움직이는 친구
  const [acting, setActing] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const keys = locale === "ko" ? ORDER.ko : ORDER.other;
  const all = locale === "ko" ? links : [...links, ...EXTRA[locale]];

  // 좁은 화면에서는 그림이 옆으로 길다: 가운데에서 시작한다
  useEffect(() => { const el = scroller.current; if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  // 캐릭터를 누르면 한 동작을 천천히 하고 돌아온다. 게임으로 가는 것은 이름표다
  const act = (key: string) => {
    if (acting || !SCENES[key]) return;
    setActing(key);
    timer.current = setTimeout(() => setActing(""), 1500);
  };

  return (
    <section className={styles.stage}>
      <h1 className={styles.title}>{TITLE[locale]}</h1>
      <div className={styles.scroller} ref={scroller}>
        <div className={styles.room}>
          <Image src="/games-room/room-2.webp" alt="" fill priority sizes="(max-aspect-ratio: 16/9) 178svh, 100vw" />
          {Object.entries(SCENES).map(([key, [l, t, w, h]]) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={key} className={`${styles.scene} ${acting === key ? styles.on : ""}`} src={`/games-room/f-${key}-1.webp`} alt="" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` }} />
          ))}
          {all.map(([name, link], i) => {
            const key = keys[i], at = SPOTS[key], href = DRAWER[key] ?? link;
            if (!at) return null;
            const label = <><i aria-hidden="true" /><span>{name}</span></>;
            return (
              <div key={key} className={`${styles.spot} ${NEAR.has(key) ? styles.near : ""}`} style={{ left: `${at[0]}%`, top: `${at[1]}%`, "--w": at[2], "--h": at[3] } as React.CSSProperties}>
                {href.startsWith("/") ? <Link href={href}>{label}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>}
                <button type="button" className={styles.body} aria-label={name} onClick={() => act(key)} />
              </div>
            );
          })}
        </div>
      </div>
      <p className={styles.hint}>{HINT[locale]}<small>{SWIPE[locale]}</small></p>
    </section>
  );
}
