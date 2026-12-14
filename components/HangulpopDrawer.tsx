"use client";
/* 장면 그림은 영상과 같은 자리에 겹쳐야 해서 next/image 대신 그냥 img를 쓴다 */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import type { DrawerGame } from "@/lib/fourthDrawer";
import { DrawerPicker, DrawerStep } from "./MemoryDrawers";
import "./GachapopDrawer.css";
import "./HangulpopDrawer.css";

/**
 * 한글팝 소개(한국어). 책상 서랍이 열리는 영상 → 네 번째 기억: 책꽂이 영상(글자 친구 셋이 책에서 나온다) → 창턱 영상(쪽지의 한 글자를 고쳐 쓴다)
 * → 창턱 위 쪽지 장면. 쪽지를 누르면 고쳐 쓰는 영상을 다시 본다. 끝나면 "다른 서랍 / 단서 찾기" 두 갈래.
 * 흐름과 화면 규칙, 모양(GachapopDrawer.css의 .gpd)은 가챠팝 서랍을 그대로 따르고, 이 서랍만 다른 것은 HangulpopDrawer.css에 둔다.
 * 장면 그림은 창턱 영상의 마지막 장면이다. 아래는 서랍 속 진열장과 단서.
 * 한글팝·한자팝·일어팝·한글팝 트래블이 이 서랍을 함께 쓴다: 들어온 주소의 게임(current)이 먼저 보이고, 이름 줄에서 바꿔 볼 수 있다.
 */
const P = "/hangulpop-drawer/";

export default function HangulpopDrawer({ games, current }: { games: DrawerGame[]; current: string }) {
  const [cur, setCur] = useState(current);
  const game = games.find((g) => g.key === cur)!;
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

    // 책꽂이 영상이 끝나면 창턱 영상으로, 창턱 영상이 끝나면 빛이 번지며 쪽지 장면이 남는다
    const toNight = () => { if (!alive) return; night.currentTime = 0; m.classList.add("night-on"); play(night); };
    // 영상이 끝나고 쪽지 장면이 자리 잡으면 두 갈래(다른 서랍 / 단서 찾기)를 띄운다. 쪽지는 그대로 눌러 볼 수 있다
    const offer = () => { if (!busy && m.classList.contains("scene")) m.classList.add("ask"); };
    const arrive = () => {
      if (!alive || m.classList.contains("scene")) return;
      m.classList.add("flash");
      requestAnimationFrame(() => requestAnimationFrame(() => { m.classList.remove("flash", "night-on"); m.classList.add("scene"); later(offer, 4500); }));
    };
    // 처음: 책상 서랍이 열리고(왁뿌팝 서랍과 같은 영상), 그 빛 속에서 책꽂이 영상이 이어진다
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
    // 쪽지를 누르면 고쳐 쓰는 영상을 다시 본다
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

    // 서랍 속 단서: 손이 닿으면 그 자리가 잠깐 밝아지고 한마디만 남긴다. 가끔은 저절로 반짝인다
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const words: Record<string, string> = {
      clock: "2시 22분. 그 밤에도 이 시각이었어.",
      fur: "회색 털. 책 사이에 끼어 있었어.",
      star: "주황 별. 어디서 봤더라.",
      pencil: "몽당연필. 누가 이렇게 오래 썼을까.",
      dent: "동그랗게 눌린 자리. 뭐가 있었을까.",
      hat: "글자 모자. 책에서 떨어졌나 봐.",
      eraser: "지우개 가루. 딱 한 글자만큼.",
    };
    // 새로 나온 물건 셋은 오려 낸 조각이라 움직인다(바탕 그림에서는 지워 두었다). 나머지는 빛만 반짝인다
    const moves: Record<string, (k: number) => Keyframe[]> = {
      // 몽당연필: 옆으로 데구르르 조금 굴렀다가 제자리로 돌아온다
      pencil: (k) => [[0, 0, 0], [4, 3, 2.5], [5.5, 4, 3.5], [2, 1.5, 1], [-1, -.7, -.6], [0, 0, 0]].map(([x, y, r]) => ({ transform: `translate(${x * k}%, ${y * k}%) rotate(${r * k}deg)` })),
      // 글자 모자: 바닥에 닿은 쪽을 축으로 오뚝이처럼 흔들린다
      hat: (k) => [0, -9, 7, -5, 3, -1.5, 0].map((r) => ({ transform: `rotate(${r * k}deg)` })),
      // 지우개: 지우듯 부르르 떤다
      eraser: (k) => [[0, 0], [-3, 1], [3, -1.5], [-3, 1.5], [2.5, -1], [-2, 1], [1, 0], [0, 0]].map(([x, y]) => ({ transform: `translate(${x * k}%, ${y * k}%)` })),
    };
    const time: Record<string, number> = { pencil: 1300, hat: 1500, eraser: 600 };
    const glow = (kind: string, k: number) => {
      if (still) return;
      about.querySelectorAll<HTMLElement>(`.clue.${kind}`).forEach((el) => {
        if (moves[kind]) el.querySelector(".piece")?.animate(moves[kind](Math.min(k, 1.5)), { duration: time[kind], easing: "ease-in-out" });
        // 바닥에 흩어진 지우개 가루가 지우개를 따라 바닥에 붙은 채 살짝 떨린다(위로 뜨지 않는다)
        el.querySelector(".crumbs")?.animate([0, 1.2, -1, .8, -.5, .3, 0].map((x) => ({ transform: `translate(${x * k}%, ${x * .35 * k}%)` })), { duration: 600, delay: 80, easing: "ease-out" });
        el.querySelector("i")?.animate([{ opacity: 0, scale: .7 }, { opacity: Math.min(1, .6 * k), scale: 1, offset: .25 }, { opacity: 0, scale: 1.1 }], { duration: 1300, easing: "ease-out" });
      });
    };
    let hush = 0;
    // 찾은 단서 수: 가로·세로 그림에 같은 단서가 하나씩 있어 종류로 센다
    const count = $<HTMLElement>("count"), found = new Set<string>(), total = new Set(Array.from(about.querySelectorAll<HTMLElement>(".clue"), (c) => c.dataset.kind)).size;
    const tally = () => { count.textContent = found.size === total ? "다 찾았어요" : `단서 ${found.size} / ${total}`; };
    tally();
    about.querySelectorAll<HTMLElement>(".clue").forEach((b) => on(b, "click", () => {
      const kind = b.dataset.kind!;
      found.add(kind); tally();
      glow(kind, 1.8);
      whisper.textContent = words[kind]; whisper.classList.add("show");
      clearTimeout(hush); hush = window.setTimeout(() => whisper.classList.remove("show"), 3800);
    }));
    const loops: number[] = [];
    const every = (kind: string, k: number, first: number, gap: number) => {
      const go = () => { if (!alive) return; glow(kind, k); loops.push(window.setTimeout(go, gap + Math.random() * 1500)); };
      loops.push(window.setTimeout(go, first));
    };
    every("star", .9, 1500, 6500); every("clock", .7, 4200, 7000); every("hat", .6, 7000, 11000); every("eraser", .6, 10000, 13000); every("pencil", .6, 13000, 15000);
    // 2시 22분이면 시계가 계속 밝다
    const tick = () => { const d = new Date(); about.classList.toggle("now", d.getHours() % 12 === 2 && d.getMinutes() === 22); };
    tick(); const clock = window.setInterval(tick, 20000);

    return () => {
      alive = false; ac.abort();
      timers.forEach(clearTimeout); loops.forEach(clearTimeout); clearTimeout(hush); clearInterval(clock);
      for (const v of [open, openSound, day, night, film, closeFilm]) v.pause();
    };
  }, []);

  const store = (
    <>
      <a href={game.appStoreUrl} target="_blank" rel="noopener noreferrer">App Store</a>
      <a href={game.playStoreUrl} target="_blank" rel="noopener noreferrer">Google Play</a>
    </>
  );

  return (
    <div className="gpd hpd" ref={root}>
      <section className="gpd-m" id="gpd-m" aria-label="한글팝 서랍">
        <video className="day" id="gpd-day" src={`${P}shelf.mp4`} poster={`${P}shelf-poster.jpg`} muted playsInline preload="auto" />
        <video className="night" id="gpd-night" src={`${P}note.mp4`} muted playsInline preload="auto" />
        <video className="open" id="gpd-open" src="/wakppop-drawer/drawer.mp4" poster="/wakppop-drawer/drawer-poster.jpg" muted playsInline preload="auto" />
        <audio id="gpd-openSound" src="/wakppop-drawer/drawer-sound.mp3" preload="auto" />
        <video className="close" id="gpd-closeFilm" src="/wakppop-drawer/drawer-close.mp4" muted playsInline preload="none" />
        <div className="blur" aria-hidden="true" />
        <div className="box">
          <img className="plate" src={`${P}plate.jpg`} alt="" />
          <video className="film" id="gpd-film" src={`${P}note.mp4`} playsInline preload="auto" />
          <button className="capsule" id="gpd-capsule" type="button" aria-label="고쳐 쓴 쪽지"><i aria-hidden="true" /></button>
        </div>
        <div className="light" aria-hidden="true" />
        <div className="top"><DrawerStep current={4} /></div>
        <p className="note">한 글자만, 고쳐 둘게요.</p>
        <div className="dim" aria-hidden="true" />
        <div className="choice" role="group" aria-label="다음으로">
          <button type="button" id="gpd-toDrawer">다른 서랍 열어 보기</button>
          <button type="button" id="gpd-toClues">서랍 속 단서 찾기</button>
        </div>
        <DrawerPicker current={4} onBack={() => back.current()} />
        <p className="links"><a href="#gpd-about">{game.name}</a><span aria-hidden="true">·</span>{store}</p>
        <div className="bar">
          <button type="button" id="gpd-sound">소리 켜기</button>
          <button type="button" id="gpd-again">처음부터</button>
        </div>
      </section>

      <section className="about" id="gpd-about" aria-labelledby="gpd-about-title">
        <div className="stage">
          <div className="frame">
            <picture>
              <source media="(max-aspect-ratio: 4/5)" srcSet={`${P}shelf-tall.webp`} />
              <img src={`${P}shelf-wide.webp`} alt="밤에 열린 서랍. 벨벳 칸마다 시계, 털 뭉치, 별, 몽당연필, 글자 모자, 지우개가 놓여 있고, 가운데 한 칸은 비어 있다" loading="lazy" />
            </picture>
            <div className="clues w">
              <Clue kind="clock" label="시계" box="30 13 9.5 18" />
              <Clue kind="fur" label="회색 털" box="43 15.5 13 14" />
              <Clue kind="star" label="주황 별" box="61.5 14.5 8 14" />
              <Clue kind="pencil" label="몽당연필" box="29.5 38 10 20" src="w-pencil.webp" />
              <Clue kind="dent" label="빈 칸" box="45 39 10.5 20" />
              <Clue kind="hat" label="글자 모자" box="59.5 38 11.5 18" src="w-hat.webp" />
              <Clue kind="eraser" label="지우개 가루" box="60 65 10 16" src="w-eraser.webp" />
            </div>
            <div className="clues t">
              <Clue kind="clock" label="시계" box="13.5 17.5 16.5 16.5" />
              <Clue kind="fur" label="회색 털" box="37 22.5 24.5 11" />
              <Clue kind="star" label="주황 별" box="71.5 22 12.5 10" />
              <Clue kind="pencil" label="몽당연필" box="13.5 41 16.5 15.5" src="t-pencil.webp" />
              <Clue kind="dent" label="빈 칸" box="41 42 18 14.5" />
              <Clue kind="hat" label="글자 모자" box="67.5 41 20 14" src="t-hat.webp" />
              <Clue kind="eraser" label="지우개 가루" box="68 61.5 18.5 13.5" src="t-eraser.webp" />
            </div>
          </div>
        </div>
        <div className="copy">
          <h1 id="gpd-about-title">{game.name}</h1>
          {/* 이야기 조각이 숨어 있는 앱은 한글팝뿐이다 */}
          {cur === "hangulpop" && <p className="hint">한글팝 어딘가에, 이 서랍의 이야기가 숨어 있어요.</p>}
          <div className="games" role="group" aria-label="이 서랍의 게임">
            {games.map((g) => <button key={g.key} type="button" aria-pressed={g.key === cur} onClick={() => setCur(g.key)}>{g.name}</button>)}
          </div>
          <p className="count" id="gpd-count" aria-live="polite" />
          <p className="whisper" id="gpd-whisper" aria-live="polite" />
          <div className="stores">{store}</div>
          <p className="fine">{game.fine}</p>
        </div>
        <div className="outside">
          <h2>게임 소개</h2>
          <p>{game.intro}</p>
        </div>
      </section>
    </div>
  );
}

function Clue({ kind, label, box, src }: { kind: string; label: string; box: string; src?: string }) {
  const [left, top, width, height] = box.split(" ");
  return (
    <button type="button" className={`clue ${kind}`} data-kind={kind} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }} aria-label={label}>
      {kind === "eraser" && src && <img className="crumbs" src={P + src.replace("eraser", "crumbs")} alt="" draggable={false} />}
      {src && <img className="piece" src={P + src} alt="" draggable={false} />}
      <i />
    </button>
  );
}
