"use client";
/* 장면 그림은 영상과 같은 자리에 겹쳐야 해서 next/image 대신 그냥 img를 쓴다 */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import type { GamePage } from "@/lib/gamePages";
import { DrawerPicker } from "./MemoryDrawers";
import "./GachapopDrawer.css";
import "./HangulpopDrawer.css";

/**
 * 한글팝 소개(한국어). 책상 서랍이 열리는 영상 → 네 번째 기억: 책꽂이 영상(글자 친구 셋이 책에서 나온다) → 창턱 영상(쪽지의 한 글자를 고쳐 쓴다)
 * → 창턱 위 쪽지 장면. 쪽지를 누르면 고쳐 쓰는 영상을 다시 본다. 끝나면 "다른 서랍 / 단서 찾기" 두 갈래.
 * 흐름과 화면 규칙, 모양(GachapopDrawer.css의 .gpd)은 가챠팝 서랍을 그대로 따르고, 이 서랍만 다른 것은 HangulpopDrawer.css에 둔다.
 * 장면 그림은 창턱 영상의 마지막 장면이다. 서랍 속 진열장(단서)은 그림이 준비되면 넣는다.
 */
const P = "/hangulpop-drawer/";

export default function HangulpopDrawer({ page }: { page: GamePage }) {
  const root = useRef<HTMLDivElement>(null);
  const back = useRef(() => {});

  useEffect(() => {
    const r = root.current;
    if (!r) return;
    const $ = <T extends HTMLElement>(id: string) => r.querySelector<T>(`#gpd-${id}`)!;
    const m = $<HTMLElement>("m"), day = $<HTMLVideoElement>("day"), night = $<HTMLVideoElement>("night"), film = $<HTMLVideoElement>("film"), closeFilm = $<HTMLVideoElement>("closeFilm"), open = $<HTMLVideoElement>("open"), openSound = $<HTMLAudioElement>("openSound"),
      capsule = $<HTMLButtonElement>("capsule"), sound = $<HTMLButtonElement>("sound"), again = $<HTMLButtonElement>("again"),
      about = $<HTMLElement>("about");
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

    return () => {
      alive = false; ac.abort();
      timers.forEach(clearTimeout);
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
        <p className="top">네 번째 기억</p>
        <p className="note">한 글자만, 고쳐 둘게요.</p>
        <div className="dim" aria-hidden="true" />
        <div className="choice" role="group" aria-label="다음으로">
          <button type="button" id="gpd-toDrawer">다른 서랍 열어 보기</button>
          <button type="button" id="gpd-toClues">서랍 속 단서 찾기</button>
        </div>
        <DrawerPicker current={4} onBack={() => back.current()} />
        <p className="links"><a href="#gpd-about">한글팝</a><span aria-hidden="true">·</span>{store}</p>
        <div className="bar">
          <button type="button" id="gpd-sound">소리 켜기</button>
          <button type="button" id="gpd-again">처음부터</button>
        </div>
      </section>

      <section className="about" id="gpd-about" aria-labelledby="gpd-about-title">
        <div className="copy">
          <h1 id="gpd-about-title">한글팝</h1>
          <p className="hint">한글팝 어딘가에, 이 서랍의 이야기가 숨어 있어요.</p>
          <div className="stores">{store}</div>
          <p className="fine">{page.fineprint}</p>
        </div>
        <div className="outside">
          <h2>게임 소개</h2>
          <p>한글팝은 쉬운 한국어를 게임으로 배우는 앱이에요. 우리 동네 장소에서 쓰는 생활 대화를 익히고, 단어 줄다리기와 문장 만들기, 생활 게임 6종을 즐기고, 모은 코인으로 마이룸을 꾸며요. iPhone과 Android에서 무료로 받을 수 있어요.</p>
        </div>
      </section>
    </div>
  );
}
