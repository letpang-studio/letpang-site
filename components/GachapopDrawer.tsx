"use client";
/* 단서 자리는 진열장 그림 위 % 위치에 얹어야 해서 next/image 대신 그냥 img를 쓴다 */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import type { GamePage } from "@/lib/gamePages";
import "./GachapopDrawer.css";

/**
 * 가챠팝 소개(한국어). 세 번째 기억: 낮 영상(아이가 푸딩 강아지를 데려간다) → 밤 영상(고양이 꼬리가 손잡이를 건드려 쪽지 캡슐이 나온다)
 * → 창턱 위 빛나는 캡슐. 캡슐을 누르면 열리는 영상, 끝나면 "다른 서랍 / 단서 찾기" 두 갈래. 아래는 서랍 속 진열장과 단서.
 * 흐름과 화면 규칙은 왁뿌팝 서랍(WakppopDrawer)을 따른다. 캡슐 장면 그림은 여는 영상의 첫 장면이라 영상과 어긋나지 않는다.
 */
const P = "/gachapop-drawer/";

export default function GachapopDrawer({ page }: { page: GamePage }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const r = root.current;
    if (!r) return;
    const $ = <T extends HTMLElement>(id: string) => r.querySelector<T>(`#gpd-${id}`)!;
    const m = $<HTMLElement>("m"), day = $<HTMLVideoElement>("day"), night = $<HTMLVideoElement>("night"), film = $<HTMLVideoElement>("film"),
      capsule = $<HTMLButtonElement>("capsule"), sound = $<HTMLButtonElement>("sound"), again = $<HTMLButtonElement>("again"),
      about = $<HTMLElement>("about"), whisper = $<HTMLElement>("whisper");
    let timers: number[] = [], muted = true, busy = false, alive = true;
    const loops: number[] = [];
    const later = (f: () => void, ms: number) => { timers.push(window.setTimeout(f, ms)); };
    const ac = new AbortController();
    const on = (el: EventTarget, type: string, f: EventListener) => el.addEventListener(type, f, { signal: ac.signal });
    const play = (v: HTMLVideoElement) => { v.muted = muted; return v.play().catch(() => { v.muted = true; return v.play().catch(() => {}); }); };
    m.className = "gpd-m";

    // 낮 영상이 끝나면 밤 영상으로, 밤 영상이 끝나면 빛이 번지며 창턱 위 캡슐 장면이 남는다
    const toNight = () => { if (!alive) return; night.currentTime = 0; m.classList.add("night-on"); play(night); };
    const arrive = () => {
      if (!alive || m.classList.contains("scene")) return;
      m.classList.add("flash");
      requestAnimationFrame(() => requestAnimationFrame(() => { m.classList.remove("flash", "night-on"); m.classList.add("scene"); }));
    };
    on(day, "ended", toNight);
    on(night, "ended", arrive);
    on(day, "click", () => { if (day.ended) toNight(); });
    const start = () => {
      timers.forEach(clearTimeout); timers = []; busy = false;
      window.scrollTo(0, 0); m.className = "gpd-m";
      for (const v of [film, night, day]) { v.pause(); v.currentTime = 0; }
      play(day);
    };
    const remember = () => { try { sessionStorage.setItem("letpang-sound", muted ? "off" : "on"); } catch {} };
    on(sound, "click", () => {
      muted = !muted; day.muted = night.muted = muted; sound.textContent = muted ? "소리 켜기" : "소리 끄기"; remember();
    });
    on(again, "click", start);
    // 캡슐을 한 번 누르면 바로 열리는 영상
    on(capsule, "click", () => {
      if (busy) return;
      busy = true; muted = false; sound.textContent = "소리 끄기"; remember();
      film.currentTime = 0;
      play(film).then(() => { if (!film.paused) m.classList.add("playing"); else busy = false; });
    });
    on(film, "ended", () => later(() => m.classList.add("ask", "seen"), 900));
    const settle = () => { m.classList.remove("playing"); film.currentTime = 0; busy = false; };
    // 단서 찾기: 장면이 어두워지며 가라앉고, 화면이 서랍 속 진열장까지 내려간다
    on($("toClues"), "click", () => {
      m.classList.remove("ask");
      const header = document.querySelector<HTMLElement>(".header")?.offsetHeight ?? 0;
      const from = scrollY, to = about.getBoundingClientRect().top + scrollY - header, t0 = performance.now(), D = 1700;
      m.animate([{ filter: "none", transform: "none" }, { filter: "brightness(.35) blur(4px)", transform: "scale(1.04)" }], { duration: D, easing: "ease-in" });
      const ease = (x: number) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
      const step = (now: number) => { if (!alive) return; const x = Math.min(1, (now - t0) / D); scrollTo(0, from + (to - from) * ease(x)); if (x < 1) requestAnimationFrame(step); else settle(); };
      requestAnimationFrame(step);
    });
    // 다른 서랍: 아직 다음 서랍이 없으니 불을 낮추고 한마디 남긴 뒤 캡슐 장면으로 돌아온다
    on($("toDrawer"), "click", () => {
      m.classList.remove("ask"); m.classList.add("dark", "soon-on");
      later(() => { settle(); m.classList.remove("dark", "soon-on"); }, 3200);
    });
    try { if (sessionStorage.getItem("letpang-sound") === "on") { muted = false; sound.textContent = "소리 끄기"; } } catch {}
    play(day);

    // 서랍 속 단서: 손이 닿으면 그 자리가 잠깐 밝아지고 한마디만 남긴다. 가끔은 저절로 반짝인다
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const words: Record<string, string> = {
      clock: "2시 22분. 그 밤에도 이 시각이었어.",
      fur: "회색 털. 창틀에 걸려 있었어.",
      star: "주황 별. 어디서 봤더라.",
      puppy: "푸딩 강아지. 오래 곁을 지켰어.",
      ball: "금 간 볼. 옆 서랍에서 굴러왔나 봐.",
      capsule: "빈 캡슐. 하나는 아직 어딘가에.",
      dent: "동그랗게 눌린 자리. 뭐가 있었을까.",
    };
    const glow = (kind: string, k: number) => {
      if (still) return;
      about.querySelectorAll<HTMLElement>(`.clue.${kind} i`).forEach((el) =>
        el.animate([{ opacity: 0, scale: .7 }, { opacity: Math.min(1, .6 * k), scale: 1, offset: .25 }, { opacity: 0, scale: 1.1 }], { duration: 1300, easing: "ease-out" }));
    };
    let hush = 0;
    about.querySelectorAll<HTMLElement>(".clue").forEach((b) => on(b, "click", () => {
      const kind = b.dataset.kind!;
      glow(kind, 1.6);
      whisper.textContent = words[kind]; whisper.classList.add("show");
      clearTimeout(hush); hush = window.setTimeout(() => whisper.classList.remove("show"), 3800);
    }));
    const every = (kind: string, first: number, gap: number) => {
      const go = () => { if (!alive) return; glow(kind, .8); loops.push(window.setTimeout(go, gap + Math.random() * 1500)); };
      loops.push(window.setTimeout(go, first));
    };
    every("star", 1500, 6500); every("clock", 4200, 7000); every("fur", 9000, 13000); every("capsule", 14000, 15000);
    // 2시 22분이면 시계가 계속 밝다
    const tick = () => { const d = new Date(); about.classList.toggle("now", d.getHours() % 12 === 2 && d.getMinutes() === 22); };
    tick(); const clock = window.setInterval(tick, 20000);

    return () => {
      alive = false; ac.abort();
      timers.forEach(clearTimeout); loops.forEach(clearTimeout); clearTimeout(hush); clearInterval(clock);
      for (const v of [day, night, film]) v.pause();
    };
  }, []);

  const store = (
    <>
      <a href={page.appStoreUrl} target="_blank" rel="noopener noreferrer">App Store</a>
      <a href={page.playStoreUrl} target="_blank" rel="noopener noreferrer">Google Play</a>
    </>
  );

  return (
    <div className="gpd" ref={root}>
      <section className="gpd-m" id="gpd-m" aria-label="가챠팝 서랍">
        <video className="day" id="gpd-day" src={`${P}day.mp4`} poster={`${P}day-poster.jpg`} muted playsInline preload="auto" />
        <video className="night" id="gpd-night" src={`${P}night.mp4`} muted playsInline preload="auto" />
        <div className="blur" aria-hidden="true" />
        <div className="box">
          <img className="plate" src={`${P}plate.jpg`} alt="" />
          <video className="film" id="gpd-film" src={`${P}open.mp4`} playsInline preload="auto" />
          <button className="capsule" id="gpd-capsule" type="button" aria-label="쪽지 캡슐"><i aria-hidden="true" /></button>
        </div>
        <div className="light" aria-hidden="true" />
        <p className="top">세 번째 기억</p>
        <p className="note">아직, 접혀 있어요.</p>
        <div className="dim" aria-hidden="true" />
        <p className="soon">다음 서랍은 곧 열려요.</p>
        <div className="choice" role="group" aria-label="다음으로">
          <button type="button" id="gpd-toDrawer">다른 서랍 열어 보기</button>
          <button type="button" id="gpd-toClues">서랍 속 단서 찾기</button>
        </div>
        <p className="links"><a href="#gpd-about">가챠팝</a><span aria-hidden="true">·</span>{store}</p>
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
              <img src={`${P}shelf-wide.webp`} alt="밤에 열린 서랍. 벨벳 칸마다 시계, 털 뭉치, 별, 푸딩 강아지, 금 간 볼, 빈 캡슐이 놓여 있고, 가운데 한 칸은 비어 있다" loading="lazy" />
            </picture>
            <div className="clues w">
              <Clue kind="clock" label="시계" box="30 13 9 17" />
              <Clue kind="fur" label="회색 털" box="43.5 15 12 14" />
              <Clue kind="star" label="주황 별" box="61.5 15 7.5 12" />
              <Clue kind="puppy" label="푸딩 강아지" box="29 37 11 21" />
              <Clue kind="dent" label="빈 칸" box="45 40 11 18" />
              <Clue kind="ball" label="금 간 볼" box="59.5 38 11 19" />
              <Clue kind="capsule" label="빈 캡슐" box="59 65 14 19" />
            </div>
            <div className="clues t">
              <Clue kind="clock" label="시계" box="12.5 17 15.5 16.5" />
              <Clue kind="fur" label="회색 털" box="37.5 21 23 11.5" />
              <Clue kind="star" label="주황 별" box="73.5 21.5 12 9.5" />
              <Clue kind="puppy" label="푸딩 강아지" box="10.5 39 18.5 17.5" />
              <Clue kind="dent" label="빈 칸" box="41.5 41.5 17 15" />
              <Clue kind="ball" label="금 간 볼" box="69 40.5 20 15" />
              <Clue kind="capsule" label="빈 캡슐" box="67.5 62.5 25 15" />
            </div>
          </div>
        </div>
        <div className="copy">
          <h1 id="gpd-about-title">가챠팝</h1>
          <p className="hint">가챠팝 어딘가에, 이 서랍의 이야기가 숨어 있어요.</p>
          <p className="whisper" id="gpd-whisper" aria-live="polite" />
          <div className="stores">{store}</div>
          <p className="fine">{page.fineprint}</p>
        </div>
        <div className="outside">
          <h2>서랍 밖에서</h2>
          <p>가챠팝은 캡슐 뽑기로 30개 시리즈 360종의 친구를 모으고, 겹친 친구를 반짝이로 합성해 도감 720종을 채우는 수집 게임이에요. 머지 주문, 스티커북, 피규어 진열장 꾸미기도 함께 들어 있어요. iPhone과 Android에서 무료로 받을 수 있어요.</p>
        </div>
      </section>
    </div>
  );
}

function Clue({ kind, label, box }: { kind: string; label: string; box: string }) {
  const [left, top, width, height] = box.split(" ");
  return (
    <button type="button" className={`clue ${kind}`} data-kind={kind} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }} aria-label={label}>
      <i />
    </button>
  );
}
