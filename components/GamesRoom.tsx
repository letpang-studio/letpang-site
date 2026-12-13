"use client";

import Image from "next/image";
import Link from "next/link";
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
// 책꽂이의 글자 친구: 2D 캐릭터와 같은 생김새의 입체 인형. 서 있는·웅크린·뛴 모습 석 장을 같은 자리에 겹쳐 둔다. [왼쪽 %, 위 %, 폭 %, 높이 %]
const DOLLS: Record<string, number[]> = { hangul: [31.453, 27.006, 4.3, 9.811], hanja: [30.224, 40.442, 3.851, 9.167], japanese: [31.514, 53.632, 4.013, 8.575] };
const DOLL_STEPS = [1, 2, 1, 2, 1, 0];
// 나머지 여섯 자리: 같은 방을 자세만 바꿔 그린 장면에서 그 자리만 잘라 온 조각. 배경은 같아서 겹쳐도 친구만 움직여 보인다.
// box는 [왼쪽 %, 위 %, 폭 %, 높이 %], frames는 가진 장면 번호, steps는 눌렀을 때 차례로 보여 줄 장면(0은 평소 모습)
const SCENES: Record<string, { box: number[]; frames: number[]; steps: number[]; ms: number }> = {
  rainbow: { box: [11.501, 43.327, 12.082, 26.009], frames: [1, 2, 3], steps: [1, 2, 2, 3, 2, 3, 2, 2, 1, 0], ms: 240 },
  gacha: { box: [1.562, 46.094, 15.807, 33.984], frames: [1, 2, 3], steps: [1, 0, 1, 2, 2, 3, 3, 3, 3, 0], ms: 260 },
  color: { box: [24.618, 66.016, 21.294, 27.214], frames: [1, 2, 3], steps: [1, 2, 2, 3, 2, 3, 2, 2, 1, 0], ms: 260 },
  travel: { box: [74.055, 58.236, 13.027, 28.418], frames: [1, 2, 3], steps: [1, 1, 2, 3, 2, 3, 2, 1, 0], ms: 240 },
  movie: { box: [48.892, 59.44, 14.426, 17.643], frames: [1, 3], steps: [1, 3, 3, 3, 3, 3, 1, 0], ms: 300 },
  wax: { box: [38.063, 36.849, 20.24, 23.535], frames: [1, 3], steps: [1, 0, 1, 3, 1, 3, 3, 1, 0], ms: 200 },
};
const HINT = { ko: "친구를 누르면 움직이고, 이름표를 누르면 게임으로 가요.", en: "Tap a friend to see it move. Tap a name to open its game.", ja: "友だちをタップすると動きます。名前をタップするとゲームへ。" };
const SWIPE = { ko: "옆으로 넘기면 방이 더 보여요.", en: "Swipe sideways to see more of the room.", ja: "横にスワイプすると部屋がもっと見えます。" };
const TITLE = { ko: "게임", en: "Games", ja: "ゲーム" };

/** '게임' 메뉴: 불 꺼진 방 한 장. 친구를 누르면 움직이고, 이름표를 누르면 그 게임으로 간다 */
export default function GamesRoom({ locale, links }: { locale: Locale; links: [string, string][] }) {
  const scroller = useRef<HTMLDivElement>(null);
  // 지금 움직이는 친구와 그 장면 번호
  const [play, setPlay] = useState<{ key: string; frame: number } | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const keys = locale === "ko" ? ORDER.ko : ORDER.other;
  const all = locale === "ko" ? links : [...links, ...EXTRA[locale]];

  // 좁은 화면에서는 그림이 옆으로 길다: 가운데에서 시작한다
  useEffect(() => { const el = scroller.current; if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; }, []);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // 캐릭터를 누르면 제 몸짓만 한다. 게임으로 가는 것은 이름표다
  const act = (key: string) => {
    if (play) return;
    const steps = SCENES[key]?.steps ?? DOLL_STEPS, ms = SCENES[key]?.ms ?? 190;
    timers.current = steps.map((frame, i) => setTimeout(() => setPlay(i === steps.length - 1 ? null : { key, frame }), i * ms));
  };
  const frameOf = (key: string) => (play?.key === key ? play.frame : 0);

  return (
    <section className={styles.stage}>
      <h1 className={styles.title}>{TITLE[locale]}</h1>
      <div className={styles.scroller} ref={scroller}>
        <div className={styles.room}>
          <Image src="/games-room/room.webp" alt="" fill priority sizes="(max-aspect-ratio: 16/9) 178svh, 100vw" />
          {Object.entries(SCENES).map(([key, { box: [l, t, w, h], frames }]) => frames.map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={key + n} className={`${styles.scene} ${frameOf(key) === n ? styles.on : ""}`} src={`/games-room/f-${key}-${n}.webp`} alt="" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` }} />
          )))}
          {Object.entries(DOLLS).map(([name, [l, t, w, h]]) => [0, 1, 2].map((n) => (
            <Image key={name + n} className={`${styles.doll} ${frameOf(name) === n ? styles.on : ""} ${n === 2 ? styles.up : ""}`} src={`/games-room/doll-${name}-${n}.webp`} alt="" width={600} height={760} sizes="(max-aspect-ratio: 16/9) 30svh, 16vw" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` }} />
          )))}
          {all.map(([name, link], i) => {
            const key = keys[i], at = SPOTS[key], href = DRAWER[key] ?? link;
            if (!at) return null;
            const label = <><i aria-hidden="true" /><span>{name}</span></>;
            return (
              <div key={key} className={styles.spot} style={{ left: `${at[0]}%`, top: `${at[1]}%`, "--w": at[2], "--h": at[3] } as React.CSSProperties}>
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
