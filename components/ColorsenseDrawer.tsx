"use client";
/* 장면 그림은 영상과 같은 자리에 겹쳐야 해서 next/image 대신 그냥 img를 쓴다 */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import type { GamePage } from "@/lib/gamePages";
import { DrawerPicker, DrawerStep } from "./MemoryDrawers";
import "./GachapopDrawer.css";
import "./ColorsenseDrawer.css";

/**
 * 컬러냥(Color Sense) 소개(한국어). 책상 서랍이 열리는 영상 → 다섯 번째 기억: 창턱의 고양이가 지켜보는 동안 아이 그림자가 자라는 영상
 * → 다 자란 그림자가 문으로 나가고 겨울밤이 되어 고양이가 웅크리는 영상 → 그 마지막 장면. 고양이를 누르면 떠나는 영상을 다시 본다.
 * 흐름과 화면 규칙, 모양(GachapopDrawer.css의 .gpd)은 가챠팝 서랍을 그대로 따르고, 이 서랍만 다른 것은 ColorsenseDrawer.css에 둔다.
 * 아래는 진열장 대신 색이 빠진 방이다. 창턱의 색 병을 누르면 그 색이 방의 한 구역으로 돌아오고 물건이 놓인다(색 퍼즐과 방 꾸미기).
 */
const P = "/colorsense-drawer/";

export default function ColorsenseDrawer({ page }: { page: GamePage }) {
  const root = useRef<HTMLDivElement>(null);
  const back = useRef(() => {});

  useEffect(() => {
    const r = root.current;
    if (!r) return;
    const $ = <T extends HTMLElement>(id: string) => r.querySelector<T>(`#gpd-${id}`)!;
    const m = $<HTMLElement>("m"), day = $<HTMLVideoElement>("day"), night = $<HTMLVideoElement>("night"), film = $<HTMLVideoElement>("film"), closeFilm = $<HTMLVideoElement>("closeFilm"), open = $<HTMLVideoElement>("open"), openSound = $<HTMLAudioElement>("openSound"),
      capsule = $<HTMLButtonElement>("capsule"), sound = $<HTMLButtonElement>("sound"), again = $<HTMLButtonElement>("again"),
      about = $<HTMLElement>("about"), whisper = $<HTMLElement>("whisper");
    let timers: number[] = [], muted = true, busy = false, alive = true;
    const later = (f: () => void, ms: number) => { timers.push(window.setTimeout(f, ms)); };
    const ac = new AbortController();
    const on = (el: EventTarget, type: string, f: EventListener) => el.addEventListener(type, f, { signal: ac.signal });
    const play = (v: HTMLVideoElement) => { v.muted = muted; return v.play().catch(() => { v.muted = true; return v.play().catch(() => {}); }); };
    m.className = "gpd-m";

    // 자라는 영상이 끝나면 떠나는 영상으로, 그 영상이 끝나면 빛이 번지며 겨울밤 장면이 남는다
    const toNight = () => { if (!alive) return; night.currentTime = 0; m.classList.add("night-on"); play(night); };
    // 영상이 끝나고 장면이 자리 잡으면 두 갈래(다른 서랍 / 단서 찾기)를 띄운다. 고양이는 그대로 눌러 볼 수 있다
    const offer = () => { if (!busy && m.classList.contains("scene")) m.classList.add("ask"); };
    const arrive = () => {
      if (!alive || m.classList.contains("scene")) return;
      m.classList.add("flash");
      requestAnimationFrame(() => requestAnimationFrame(() => { m.classList.remove("flash", "night-on"); m.classList.add("scene"); later(offer, 4500); }));
    };
    // 처음: 책상 서랍이 열리고(왁뿌팝 서랍과 같은 영상), 그 빛 속에서 자라는 영상이 이어진다
    const toDay = () => {
      if (!alive || !m.classList.contains("opening")) return;
      m.classList.remove("opening"); day.currentTime = 0; play(day);
    };
    const begin = () => {
      m.classList.add("opening"); open.currentTime = 0;
      open.play().then(() => { if (!muted) { openSound.currentTime = 0; openSound.play().catch(() => {}); } }).catch(toDay);
    };
    on(open, "ended", toDay);
    on(day, "ended", toNight);
    on(night, "ended", arrive);
    on(day, "click", () => { if (day.ended) toNight(); });
    const start = () => {
      timers.forEach(clearTimeout); timers = []; busy = false;
      window.scrollTo(0, 0); m.className = "gpd-m";
      for (const v of [film, night, day, closeFilm]) { v.pause(); v.currentTime = 0; }
      open.pause(); openSound.pause();
      begin();
    };
    const remember = () => { try { sessionStorage.setItem("letpang-sound", muted ? "off" : "on"); } catch {} };
    on(sound, "click", () => {
      muted = !muted; day.muted = night.muted = muted; sound.textContent = muted ? "소리 켜기" : "소리 끄기"; remember();
      if (muted) openSound.pause();
    });
    on(again, "click", start);
    // 고양이를 누르면 떠나는 영상을 다시 본다
    on(capsule, "click", () => {
      if (busy) return;
      busy = true; m.classList.remove("ask"); muted = false; sound.textContent = "소리 끄기"; remember();
      film.currentTime = 0;
      play(film).then(() => { if (!film.paused) m.classList.add("playing"); else busy = false; });
    });
    on(film, "ended", () => later(() => m.classList.add("ask", "seen"), 900));
    const settle = () => { m.classList.remove("playing"); film.currentTime = 0; busy = false; };
    // 단서 찾기: 장면이 어두워지며 가라앉고, 화면이 아래 서랍 속까지 내려간다
    on($("toClues"), "click", () => {
      m.classList.remove("ask");
      const header = document.querySelector<HTMLElement>(".header")?.offsetHeight ?? 0;
      const from = scrollY, to = about.getBoundingClientRect().top + scrollY - header, t0 = performance.now(), D = 1700;
      m.animate([{ filter: "none", transform: "none" }, { filter: "brightness(.35) blur(4px)", transform: "scale(1.04)" }], { duration: D, easing: "ease-in" });
      const ease = (x: number) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
      // 페이지의 부드러운 스크롤 설정이 매 프레임 끼어들지 않게 즉시 옮긴다
      const step = (now: number) => { if (!alive) return; const x = Math.min(1, (now - t0) / D); scrollTo({ top: from + (to - from) * ease(x), behavior: "instant" }); if (x < 1) requestAnimationFrame(step); else settle(); };
      requestAnimationFrame(step);
    });
    // 다른 서랍: 장면이 어두워지고 책상 서랍이 닫힌 뒤, 서랍 고르기 판이 뜬다(왁뿌팝 서랍 페이지와 같다)
    on($("toDrawer"), "click", () => {
      m.classList.remove("ask"); m.classList.add("dark");
      timers.forEach(clearTimeout); timers = [];
      later(() => {
        closeFilm.currentTime = 0; closeFilm.play().catch(() => m.classList.add("pick"));
        settle(); m.classList.remove("scene", "dark"); m.classList.add("closing");
      }, 450);
    });
    on(closeFilm, "ended", () => m.classList.add("pick"));
    // 이 서랍 다시 열기: 고르기 판을 닫고 서랍 열리는 영상부터 다시 본다
    back.current = start;
    try { if (sessionStorage.getItem("letpang-sound") === "on") { muted = false; sound.textContent = "소리 끄기"; } } catch {}
    begin();

    // 색이 빠진 방: 색 병을 누르면 그 색이 맡은 구역에 색과 물건이 돌아오고 병은 빈다. 셋을 다 누르면 방이 다 꾸며진다
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COLORS = ["p", "y", "b"];
    const words: Record<string, string> = {
      p: "분홍. 창가부터 따뜻해졌어.",
      y: "노랑. 문은 아직 열려 있어.",
      b: "파랑. 누가 앉던 자리일까.",
      empty: "빈 병. 색은 방에 있어.",
      all: "색이 다 모였어. 기다리던 방이야.",
      marks: "키 눈금. 어깨쯤에서 멈췄어.",
      ball: "무지개 공. 두 번째 서랍에서 봤는데.",
      tag: "이름표. 아직 아무것도 안 적혀 있어.",
    };
    // 단서마다 제 움직임이 있다. 무지개 공은 선반 위에서 살짝 기우뚱거리고, 키 눈금은 아래에서 위로 빛이 훑고, 이름표는 별처럼 반짝인다
    const glow = (kind: string, k: number) => {
      if (still) return;
      about.querySelectorAll<HTMLElement>(`.clue.${kind} i`).forEach((el) => {
        if (kind === "marks") el.animate([{ opacity: 0, translate: "0 38%" }, { opacity: Math.min(1, .7 * k), offset: .3 }, { opacity: 0, translate: "0 -38%" }], { duration: 1500, easing: "ease-in-out" });
        else if (kind === "tag") el.animate([{ opacity: 0, scale: .3, rotate: "0deg" }, { opacity: Math.min(1, .8 * k), scale: 1.1, rotate: "45deg", offset: .4 }, { opacity: 0, scale: .4, rotate: "90deg" }], { duration: 1100, easing: "ease-out" });
        else el.animate([{ opacity: 0, scale: .7 }, { opacity: Math.min(1, .6 * k), scale: 1, offset: .25 }, { opacity: 0, scale: 1.1 }], { duration: 1300, easing: "ease-out" });
      });
      // 공만, 선반에 닿은 점을 축으로 살짝 기우뚱거린다
      if (kind === "ball") about.querySelectorAll<HTMLElement>(".piece.ball").forEach((el) => el.animate([0, -9, 7, -4, 2, 0].map((r) => ({ transform: `rotate(${r * Math.min(k, 1.3)}deg)` })), { duration: 1200, easing: "ease-in-out" }));
      // 색 병은 누르고 싶게 살짝 까딱인다
      if (COLORS.includes(kind) && !about.classList.contains(`on-${kind}`)) about.querySelectorAll<HTMLElement>(`.clue.${kind}`).forEach((el) => el.animate([0, -5, 4, -2, 0].map((r) => ({ rotate: `${r * k}deg` })), { duration: 700, easing: "ease-in-out" }));
    };
    let hush = 0;
    const say = (key: string) => {
      whisper.textContent = words[key]; whisper.classList.add("show");
      clearTimeout(hush); hush = window.setTimeout(() => whisper.classList.remove("show"), 3800);
    };
    // 무지개 공을 누르면 공이 터지는 영상이 방 위에 뜬다. 끝나거나 영상을 누르면 원래의 방으로 돌아온다
    const burst = $<HTMLVideoElement>("burst");
    const burstOut = () => {
      if (about.classList.contains("bursting")) return;
      about.classList.add("bursting"); whisper.classList.remove("show");
      burst.currentTime = 0; burst.muted = false;
      burst.play().catch(() => { burst.muted = true; return burst.play().catch(burstEnd); });
    };
    const burstEnd = () => { if (!about.classList.contains("bursting")) return; about.classList.remove("bursting"); burst.pause(); say("ball"); };
    on(burst, "ended", burstEnd); on(burst, "click", burstEnd);
    // 찾은 단서 수: 가로·세로 그림에 같은 단서가 하나씩 있어 종류로 센다
    const count = $<HTMLElement>("count"), found = new Set<string>(), total = new Set(Array.from(about.querySelectorAll<HTMLElement>(".clue"), (c) => c.dataset.kind)).size;
    const tally = () => { count.textContent = found.size === total ? "다 찾았어요" : `단서 ${found.size} / ${total}`; };
    tally();
    about.querySelectorAll<HTMLElement>(".clue").forEach((b) => on(b, "click", () => {
      const kind = b.dataset.kind!;
      found.add(kind); tally();
      if (kind === "ball" && !still) return burstOut();
      glow(kind, 1.8);
      if (!COLORS.includes(kind)) return say(kind);
      if (about.classList.contains(`on-${kind}`)) return say("empty");
      about.classList.add(`on-${kind}`);
      // 색이 돌아오면 그 구역의 단서가 곧바로 한 번 움직인다
      if (kind === "b") later(() => glow("ball", 1.4), 1700);
      if (kind === "p") later(() => glow("tag", 1.6), 1700);
      const all = COLORS.every((c) => about.classList.contains(`on-${c}`));
      say(kind);
      if (all) later(() => { if (!alive) return; say("all"); glow("tag", 1.8); }, 2600);
    }));
    // 아직 누르지 않은 병은 가끔 저절로 반짝인다
    const loops: number[] = [];
    const every = (kind: string, k: number, first: number, gap: number) => {
      const go = () => { if (!alive) return; if (!about.classList.contains(`on-${kind}`)) glow(kind, k); loops.push(window.setTimeout(go, gap + Math.random() * 1500)); };
      loops.push(window.setTimeout(go, first));
    };
    every("p", .9, 1500, 6500); every("y", .9, 3600, 7000); every("b", .9, 5700, 7500);
    // 눈금은 처음부터, 무지개 공과 이름표는 제 구역에 색이 돌아온 뒤부터 가끔 움직여 눈길을 끈다
    const nudge = (kind: string, need: string | null, first: number, gap: number) => {
      const go = () => { if (!alive) return; if (!need || about.classList.contains(need)) glow(kind, 1); loops.push(window.setTimeout(go, gap + Math.random() * 1500)); };
      loops.push(window.setTimeout(go, first));
    };
    nudge("marks", null, 2600, 5200); nudge("ball", "on-b", 1800, 4200); nudge("tag", "on-p", 2400, 3600);

    return () => {
      alive = false; ac.abort();
      timers.forEach(clearTimeout); loops.forEach(clearTimeout); clearTimeout(hush);
      for (const v of [open, openSound, day, night, film, closeFilm]) v.pause();
    };
  }, []);

  const store = (
    <>
      <a href={page.appStoreUrl} target="_blank" rel="noopener noreferrer">App Store</a>
      <a href={page.playStoreUrl} target="_blank" rel="noopener noreferrer">Google Play</a>
    </>
  );

  return (
    <div className="gpd cpd" ref={root}>
      <section className="gpd-m" id="gpd-m" aria-label="컬러냥 서랍">
        <video className="day" id="gpd-day" src={`${P}grow.mp4`} poster={`${P}grow-poster.jpg`} muted playsInline preload="auto" />
        <video className="night" id="gpd-night" src={`${P}leave.mp4`} muted playsInline preload="auto" />
        <video className="open" id="gpd-open" src="/wakppop-drawer/drawer.mp4" poster="/wakppop-drawer/drawer-poster.jpg" muted playsInline preload="auto" />
        <audio id="gpd-openSound" src="/wakppop-drawer/drawer-sound.mp3" preload="auto" />
        <video className="close" id="gpd-closeFilm" src="/wakppop-drawer/drawer-close.mp4" muted playsInline preload="none" />
        <div className="blur" aria-hidden="true" />
        <div className="box">
          <img className="plate" src={`${P}plate.jpg`} alt="" />
          <video className="film" id="gpd-film" src={`${P}leave.mp4`} playsInline preload="auto" />
          <button className="capsule" id="gpd-capsule" type="button" aria-label="창턱의 고양이"><i aria-hidden="true" /></button>
        </div>
        <div className="light" aria-hidden="true" />
        <div className="top"><DrawerStep current={5} /></div>
        <p className="note">문은, 열어 둘게요.</p>
        <div className="dim" aria-hidden="true" />
        <div className="choice" role="group" aria-label="다음으로">
          <button type="button" id="gpd-toDrawer">다른 서랍 열어 보기</button>
          <button type="button" id="gpd-toClues">서랍 속 단서 찾기</button>
        </div>
        <DrawerPicker current={5} onBack={() => back.current()} />
        <p className="links"><a href="#gpd-about">컬러냥</a><span aria-hidden="true">·</span>{store}</p>
        <div className="bar">
          <button type="button" id="gpd-sound">소리 켜기</button>
          <button type="button" id="gpd-again">처음부터</button>
        </div>
      </section>

      <section className="about" id="gpd-about" aria-labelledby="gpd-about-title">
        <div className="stage">
          <div className="frame">
            <picture>
              <source media="(max-aspect-ratio: 4/5)" srcSet={`${P}t-night.webp`} />
              <img src={`${P}w-night.webp`} alt="색이 빠진 겨울밤의 방. 문은 열려 있고 문틀에 키 눈금이 있다. 창턱에 고양이가 웅크려 있고, 그 옆에 분홍, 노랑, 파랑 색 병 세 개만 빛난다" loading="lazy" />
            </picture>
            <Room k="w" />
            <Room k="t" />
            <video className="burst" id="gpd-burst" src={`${P}burst.mp4`} playsInline preload="none" aria-label="무지개 공이 터져 방이 색으로 가득 차는 영상" />
          </div>
        </div>
        <div className="copy">
          <h1 id="gpd-about-title">컬러냥</h1>
          <p className="hint">컬러냥 어딘가에, 이 서랍의 이야기가 숨어 있어요.</p>
          <p className="count" id="gpd-count" aria-live="polite" />
          <p className="whisper" id="gpd-whisper" aria-live="polite" />
          <div className="stores">{store}</div>
          <p className="fine">{page.fineprint}</p>
        </div>
        <div className="outside">
          <h2>게임 소개</h2>
          <p>컬러냥은 색을 모아 고양이를 만나고, 함께 키우며 방을 꾸미는 컬러 퍼즐 게임이에요. 공방에서 소품과 가구를 만들어 고양이 방에 놓을 수 있어요. iPhone과 Android에서 무료로 받을 수 있어요.</p>
        </div>
      </section>
    </div>
  );
}

// 병 조각(e: 색이 빠진 방의 빈 병, f: 색이 돌아온 방의 찬 병), 오려 낸 무지개 공 조각과 누르는 자리. 가로(w)와 세로(t) 그림의 위치가 다르다
const SPOTS = {
  w: {
    patch: { p: "75.99 56.62 6.88 14.37", y: "81.77 55.97 5.36 17.26", b: "84.43 57 10.05 19.31" }, ball: "33.49 12.87 9.06 16.23", pivot: "48.5% 70.7%",
    hit: { p: "78.6 56.5 3.6 10.5", y: "82.2 57.3 3.9 11.5", b: "86.1 58.3 4.7 12.5", marks: "3.9 27 2.6 52", ball: "35.4 16.5 5 9", tag: "66.6 57.5 3 5" },
  },
  t: {
    patch: { p: "30.65 77.11 19.17 14.73", y: "48.7 77.18 14.81 14.32", b: "62.41 76.97 19.07 14.73" }, ball: "33.06 25.38 12.59 9.41", pivot: "48.2% 76.5%",
    hit: { p: "36 77.5 12.5 11.5", y: "49.8 77.5 12.5 11.5", b: "63.5 77.5 12.5 11.5", marks: "2.5 35 4.5 30", ball: "35.5 26.5 7.5 6.5", tag: "19.5 76 6 5" },
  },
} as const;
const LABELS = { p: "분홍 색 병", y: "노란 색 병", b: "파란 색 병", marks: "문틀의 키 눈금", ball: "무지개 공", tag: "고양이 이름표" } as const;
const at = (box: string) => { const [left, top, width, height] = box.split(" "); return { left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }; };

function Room({ k }: { k: "w" | "t" }) {
  const s = SPOTS[k];
  return (
    <div className={`clues ${k}`}>
      {(["y", "b", "p"] as const).map((c) => <img key={c} className={`zone ${c}`} src={`${P}${k}-zone-${c}.webp`} alt="" loading="lazy" draggable={false} />)}
      <img className="zone all" src={`${P}${k}-color.webp`} alt="" loading="lazy" draggable={false} />
      {(["p", "y", "b"] as const).flatMap((c) => (["e", "f"] as const).map((v) => <img key={c + v} className={`patch ${c} ${v}`} src={`${P}${k}-${v}-${c}.webp`} style={at(s.patch[c])} alt="" loading="lazy" draggable={false} />))}
      <img className="piece ball" src={`${P}${k}-ball.webp`} style={{ ...at(s.ball), transformOrigin: s.pivot }} alt="" loading="lazy" draggable={false} />
      {(Object.keys(s.hit) as (keyof typeof LABELS)[]).map((kind) => <button key={kind} type="button" className={`clue ${kind}`} data-kind={kind} style={at(s.hit[kind])} aria-label={LABELS[kind]}><i /></button>)}
    </div>
  );
}
