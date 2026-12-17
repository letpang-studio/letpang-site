"use client";
/* 단서 자리는 진열장 그림 위 % 위치에 얹어야 해서 next/image 대신 그냥 img를 쓴다 */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import type { GamePage } from "@/lib/gamePages";
import { DrawerPicker, DrawerStep } from "./MemoryDrawers";
import "./GachapopDrawer.css";

/**
 * 가챠팝 소개(한국어). 책상 서랍이 열리는 영상 → 세 번째 기억: 낮 영상(아이가 푸딩 강아지를 데려간다) → 밤 영상(고양이 꼬리가 손잡이를 건드려 쪽지 캡슐이 나온다)
 * → 창턱 위 빛나는 캡슐. 캡슐을 누르면 열리는 영상, 끝나면 "다른 서랍 / 단서 찾기" 두 갈래. 아래는 서랍 속 진열장과 단서.
 * 흐름과 화면 규칙은 왁뿌팝 서랍(WakppopDrawer)을 따른다. 캡슐 장면 그림은 여는 영상의 첫 장면이라 영상과 어긋나지 않는다.
 */
const P = "/gachapop-drawer/";

export default function GachapopDrawer({ page }: { page: GamePage }) {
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
    const loops: number[] = [];
    const later = (f: () => void, ms: number) => { timers.push(window.setTimeout(f, ms)); };
    const ac = new AbortController();
    const on = (el: EventTarget, type: string, f: EventListener) => el.addEventListener(type, f, { signal: ac.signal });
    const play = (v: HTMLVideoElement) => { v.muted = muted; return v.play().catch(() => { v.muted = true; return v.play().catch(() => {}); }); };
    m.className = "gpd-m";

    // 낮 영상이 끝나면 밤 영상으로, 밤 영상이 끝나면 빛이 번지며 창턱 위 캡슐 장면이 남는다
    const toNight = () => { if (!alive) return; night.currentTime = 0; m.classList.add("night-on"); play(night); };
    // 영상이 끝나고 캡슐 장면이 자리 잡으면 두 갈래(다른 서랍 / 단서 찾기)를 띄운다. 캡슐은 그대로 눌러 볼 수 있다
    const offer = () => { if (!busy && m.classList.contains("scene")) m.classList.add("ask"); };
    const arrive = () => {
      if (!alive || m.classList.contains("scene")) return;
      m.classList.add("flash");
      requestAnimationFrame(() => requestAnimationFrame(() => { m.classList.remove("flash", "night-on"); m.classList.add("scene"); later(knocking, 2600); later(offer, 4500); }));
    };
    // 캡슐이 눌러 달라는 듯 저 혼자 달그락거린다(왁뿌팝 서랍의 볼과 같은 방식). 소리는 밤 영상에서 캡슐이 떨어질 때 나는 소리다
    // 짧은 소리는 Web Audio로 낸다. 아이폰은 손길 없이 새 audio 요소를 재생하지 못해서, 손이 닿을 때 깨워 둔 소리 판에 얹는다
    const nav = navigator as Navigator & { audioSession?: { type: string } };
    if (nav.audioSession) nav.audioSession.type = "playback";
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    let clacks: (AudioBuffer | null)[] = [];
    Promise.all(["clack1.mp3", "clack2.mp3"].map((f) => fetch(P + f).then((res) => res.arrayBuffer()).then((b) => ctx.decodeAudioData(b)).catch(() => null))).then((b) => { clacks = b; });
    const wake = () => { if (ctx.state !== "running") ctx.resume().catch(() => {}); };
    for (const type of ["pointerdown", "touchend", "keydown"]) on(document, type, wake);
    wake();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const toy = capsule.querySelector<HTMLElement>(".toy")!, halo = capsule.querySelector<HTMLElement>("i")!;
    // 단서 찾기로 내려가 장면이 화면에서 거의 벗어나면 멈추고, 다시 올라오면 이어진다
    let away = false;
    const seen = new IntersectionObserver(([e]) => { away = e.intersectionRatio < .35; }, { threshold: [0, .35, 1] });
    seen.observe(m);
    const hit = (power: number, light: boolean, roll = 0) => {
      if (busy || away || !m.classList.contains("scene")) return;
      if (!still) {
        if (roll) {
          const x = 1.4 * roll, rot = 5 * roll;
          toy.animate([{ transform: "none" }, { transform: `translate(${x}%, ${-.5 * power}%) rotate(${rot}deg)`, offset: .3 }, { transform: `translate(${-x * .4}%, 0) rotate(${-rot * .4}deg)`, offset: .7 }, { transform: "none" }], { duration: 900, easing: "ease-in-out" });
        } else {
          const tilt = (Math.random() < .5 ? -1 : 1) * 1.6 * power;
          toy.animate([{ transform: "none" }, { transform: `translateY(${-1.8 * power}%) rotate(${tilt}deg)`, offset: .35 }, { transform: `translateY(0) rotate(${-tilt * .4}deg)`, offset: .75 }, { transform: "none" }], { duration: 240, easing: "ease-out" });
        }
        if (light) halo.animate([{ opacity: .4 }, { opacity: 1, offset: .25 }, { opacity: .4 }], { duration: 900, easing: "ease-out" });
      }
      const buf = clacks[Math.floor(Math.random() * clacks.length)];
      if (muted || !buf || ctx.state !== "running") return;
      const src = ctx.createBufferSource(), gain = ctx.createGain();
      src.buffer = buf; src.playbackRate.value = .9 + Math.random() * .2; gain.gain.value = Math.min(1, .3 + .45 * power);
      src.connect(gain).connect(ctx.destination); src.start();
    };
    // 달그락거리는 박자: 매번 조금씩 다르게, 가끔 한 번은 옆으로 살짝 구른다
    const rhythms = [[0, 260], [0, 230, 470], [0, 900, 1150], [0, 320, 1350, 1580, 1820], [0, 600, 820, 1050]];
    const knocking = () => {
      const beats = rhythms[Math.floor(Math.random() * rhythms.length)], side = Math.random() < .5 ? -1 : 1;
      const rollAt = Math.random() < .4 ? beats.length - 1 : -1;
      beats.forEach((t, i) => later(() => hit(.65 + Math.random() * .4, i === beats.length - 1, i === rollAt ? side : 0), t + (i ? (Math.random() - .5) * 90 : 0)));
      later(knocking, 5500 + Math.random() * 3000);
    };
    // 처음: 책상 서랍이 열리고(왁뿌팝 서랍과 같은 영상), 그 빛 속에서 낮 영상이 이어진다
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
    // 캡슐을 한 번 누르면 바로 열리는 영상
    on(capsule, "click", () => {
      if (busy) return;
      busy = true; m.classList.remove("ask"); muted = false; sound.textContent = "소리 끄기"; remember();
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
    const words: Record<string, string> = {
      clock: "2시 22분. 그 밤에도 이 시각이었어.",
      fur: "회색 털. 창틀에 걸려 있었어.",
      star: "주황 별. 어디서 봤더라.",
      puppy: "푸딩 강아지. 오래 곁을 지켰어.",
      ball: "금 간 볼. 옆 서랍에서 굴러왔나 봐.",
      capsule: "빈 캡슐. 하나는 아직 어딘가에.",
      dent: "동그랗게 눌린 자리. 뭐가 있었을까.",
    };
    // 물건마다 어울리는 움직임. 오려 낸 물건 밑에는 원래 그림이 있어서, 움직이는 동안 조금 커진 채로 원래 모양을 덮는다
    type Kind = "clock" | "fur" | "star" | "puppy" | "ball" | "capsule" | "dent";
    const moves: Record<Kind, (k: number) => Keyframe[]> = {
      // 시계: 자명종처럼 따르릉 떤다(살짝일 때는 째깍 한 번)
      clock: (k) => (k > 1 ? [0, -4, 4, -4, 3.5, -3, 2.5, -1.5, 0] : [0, -1.2, 1, 0]).map((r) => ({ transform: `scale(${1 + .03 * Math.min(k, 1.2)}) rotate(${r * Math.min(k, 1)}deg)` })),
      // 털 뭉치: 숨 쉬듯 부풀었다 가라앉는다
      fur: (k) => [{ transform: "none", filter: "none" }, { transform: `scale(${1 + .07 * k}, ${1 + .05 * k})`, filter: `brightness(${1 + .08 * k})`, offset: .4 }, { transform: `scale(${1 + .02 * k})`, offset: .75 }, { transform: "none", filter: "none" }],
      // 별: 반짝이며 살짝 돈다
      star: (k) => [{ transform: "none", filter: "none" }, { transform: `scale(${1 + .1 * k}) rotate(${-10 * k}deg)`, filter: `brightness(${1 + .25 * k}) drop-shadow(0 0 ${8 * k}px rgba(255,170,80,.9))`, offset: .35 }, { transform: `scale(${1 + .04 * k}) rotate(${6 * k}deg)`, offset: .7 }, { transform: "none", filter: "none" }],
      // 푸딩 강아지: 푸딩처럼 말랑 출렁인다(아래가 붙어 있다)
      puppy: (k) => [[1, 1], [1 + .07 * k, 1], [1, 1 + .06 * k], [1 + .035 * k, 1 + .01 * k], [1, 1 + .02 * k], [1, 1]].map(([x, y]) => ({ transform: `scale(${x}, ${y})` })),
      // 금 간 볼: 별이 반짝일 때 움찔 떤다(왁뿌팝 서랍과 같다)
      ball: (k) => [[0, 0], [.03, 1.2], [.035, -1], [.03, .7], [.025, -.3], [0, 0]].map(([g, rot]) => ({ transform: `scale(${1 + g * Math.min(k, 1.5)}) rotate(${rot * k}deg)` })),
      // 빈 캡슐: 투명한 플라스틱이라 오려 낸 조각에 바탕이 함께 들어 있다. 움직이면 바탕까지 움직이니, 제자리에서 불빛이 스치듯 반짝인다
      capsule: (k) => [{ filter: "none" }, { filter: `brightness(${1 + .22 * Math.min(k, 1.5)}) saturate(${1 + .2 * Math.min(k, 1.5)})`, offset: .45 }, { filter: "none" }],
      dent: () => [{ opacity: 1 }, { opacity: 1 }],
    };
    const time: Record<Kind, number> = { clock: 700, fur: 1400, star: 1100, puppy: 900, ball: 520, capsule: 1200, dent: 1 };
    const glow = (kind: Kind, k: number) => {
      if (still) return;
      about.querySelectorAll<HTMLElement>(`.clue.${kind}`).forEach((el) => {
        const t = kind === "clock" && k <= 1 ? 400 : time[kind];
        el.animate(moves[kind](k), { duration: t * (k > 1 ? 1.15 : 1), easing: "ease-in-out" });
        // 캡슐은 비스듬한 빛줄기가 플라스틱 위를 지나간다
        if (kind === "capsule") el.animate([{ backgroundPosition: "130% 0" }, { backgroundPosition: "-30% 0" }], { duration: time.capsule * (k > 1 ? 1.3 : 1.6), easing: "ease-in-out", pseudoElement: "::after" });
        el.querySelector("i")?.animate([{ opacity: 0, scale: .7 }, { opacity: Math.min(1, .6 * k), scale: 1, offset: .25 }, { opacity: 0, scale: 1.1 }], { duration: 1300, easing: "ease-out" });
      });
    };
    let hush = 0;
    // 찾은 단서 수: 가로·세로 그림에 같은 단서가 하나씩 있어 종류로 센다
    const count = $<HTMLElement>("count"), found = new Set<string>(), total = new Set(Array.from(about.querySelectorAll<HTMLElement>(".clue"), (c) => c.dataset.kind)).size;
    const tally = () => { count.textContent = found.size === total ? "다 찾았어요" : `단서 ${found.size} / ${total}`; };
    tally();
    about.querySelectorAll<HTMLElement>(".clue").forEach((b) => on(b, "click", () => {
      const kind = b.dataset.kind as Kind;
      found.add(kind); tally();
      glow(kind, 1.8);
      whisper.textContent = words[kind]; whisper.classList.add("show");
      clearTimeout(hush); hush = window.setTimeout(() => whisper.classList.remove("show"), 3800);
    }));
    const every = (kind: Kind, k: number, first: number, gap: number) => {
      const go = () => { if (!alive) return; glow(kind, k); loops.push(window.setTimeout(go, gap + Math.random() * 1500)); };
      loops.push(window.setTimeout(go, first));
    };
    // 저절로: 별과 시계는 자주, 강아지와 털은 가끔, 볼과 캡슐은 드물게
    every("star", .8, 1500, 6500); every("clock", .6, 4200, 7000); every("puppy", .6, 7000, 11000);
    every("fur", .7, 9500, 13000); every("ball", .8, 12000, 14000); every("capsule", .5, 16000, 17000);
    // 2시 22분이면 시계가 계속 밝다
    const tick = () => { const d = new Date(); about.classList.toggle("now", d.getHours() % 12 === 2 && d.getMinutes() === 22); };
    tick(); const clock = window.setInterval(tick, 20000);

    return () => {
      alive = false; ac.abort(); seen.disconnect(); ctx.close().catch(() => {});
      timers.forEach(clearTimeout); loops.forEach(clearTimeout); clearTimeout(hush); clearInterval(clock);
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
    <div className="gpd" ref={root}>
      <section className="gpd-m" id="gpd-m" aria-label="가챠팝 서랍">
        <video className="day" id="gpd-day" src={`${P}day.mp4`} poster={`${P}day-poster.jpg`} muted playsInline preload="auto" />
        <video className="night" id="gpd-night" src={`${P}night.mp4`} muted playsInline preload="auto" />
        <video className="open" id="gpd-open" src="/wakppop-drawer/drawer.mp4" poster="/wakppop-drawer/drawer-poster.jpg" muted playsInline preload="auto" />
        <audio id="gpd-openSound" src="/wakppop-drawer/drawer-sound.mp3" preload="auto" />
        <video className="close" id="gpd-closeFilm" src="/wakppop-drawer/drawer-close.mp4" muted playsInline preload="none" />
        <div className="blur" aria-hidden="true" />
        <div className="box">
          <img className="plate" src={`${P}plate.jpg`} alt="" />
          <video className="film" id="gpd-film" src={`${P}open.mp4`} playsInline preload="auto" />
          <img className="under" src={`${P}capsule-under.webp`} alt="" />
          <button className="capsule rattle" id="gpd-capsule" type="button" aria-label="쪽지 캡슐">
            <img className="toy" src={`${P}capsule.webp`} alt="" draggable={false} /><i aria-hidden="true" />
          </button>
        </div>
        <div className="light" aria-hidden="true" />
        <div className="top"><DrawerStep current={3} /></div>
        <p className="note">아직, 접혀 있어요.</p>
        <div className="dim" aria-hidden="true" />
        <div className="choice" role="group" aria-label="다음으로">
          <button type="button" id="gpd-toDrawer">다른 서랍 열어 보기</button>
          <button type="button" id="gpd-toClues">서랍 속 단서 찾기</button>
        </div>
        <DrawerPicker current={3} onBack={() => back.current()} />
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
              <Clue kind="clock" label="시계" box="30 13 9 17" src="w-clock.webp" />
              <Clue kind="fur" label="회색 털" box="43.5 15 12 14" src="w-fur.webp" />
              <Clue kind="star" label="주황 별" box="61.5 15 7.5 12" src="w-star.webp" />
              <Clue kind="puppy" label="푸딩 강아지" box="29 37 11 21" src="w-puppy.webp" />
              <Clue kind="dent" label="빈 칸" box="45 40 11 18" />
              <Clue kind="ball" label="금 간 볼" box="59.5 38 11 19" src="w-ball.webp" />
              <Clue kind="capsule" label="빈 캡슐" box="59 65 14 19" src="w-capsule.webp" />
            </div>
            <div className="clues t">
              <Clue kind="clock" label="시계" box="12.5 17 15.5 16.5" src="t-clock.webp" />
              <Clue kind="fur" label="회색 털" box="37.5 21 23 11.5" src="t-fur.webp" />
              <Clue kind="star" label="주황 별" box="73.5 21.5 12 9.5" src="t-star.webp" />
              <Clue kind="puppy" label="푸딩 강아지" box="10.5 39 18.5 17.5" src="t-puppy.webp" />
              <Clue kind="dent" label="빈 칸" box="41.5 41.5 17 15" />
              <Clue kind="ball" label="금 간 볼" box="69 40.5 20 15" src="t-ball.webp" />
              <Clue kind="capsule" label="빈 캡슐" box="67.5 62.5 25 15" src="t-capsule.webp" />
            </div>
          </div>
        </div>
        <div className="copy">
          <h1 id="gpd-about-title">가챠팝</h1>
          <p className="hint">가챠팝 어딘가에, 이 서랍의 이야기가 숨어 있어요.</p>
          <p className="count" id="gpd-count" aria-live="polite" />
          <p className="whisper" id="gpd-whisper" aria-live="polite" />
          <div className="stores">{store}</div>
          <p className="fine">{page.fineprint}</p>
        </div>
        <div className="outside">
          <h2>게임 소개</h2>
          <p>가챠팝은 캡슐 뽑기로 30개 시리즈 360종의 친구를 모으고, 겹친 친구를 반짝이로 합성해 도감 720종을 채우는 수집 게임이에요. 머지 주문, 스티커북, 피규어 진열장 꾸미기도 함께 들어 있어요. iPhone과 Android에서 무료로 받을 수 있어요.</p>
        </div>
      </section>
    </div>
  );
}

function Clue({ kind, label, box, src }: { kind: string; label: string; box: string; src?: string }) {
  const [left, top, width, height] = box.split(" ");
  return (
    <button type="button" className={`clue ${kind}`} data-kind={kind} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }} aria-label={label}>
      {src && <img src={P + src} alt="" draggable={false} />}
      <i />
    </button>
  );
}
