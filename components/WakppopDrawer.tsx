"use client";
/* 장면 조각은 % 위치에 정확히 얹어야 해서 next/image 대신 그냥 img를 쓴다 */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { DrawerPicker, DrawerStep } from "./MemoryDrawers";
import { SITE } from "@/lib/site";
import "./WakppopDrawer.css";

/**
 * 왁뿌팝 소개(한국어). 책상 서랍이 열리는 영상 → 두 번째 기억 영상 두 편(놀이공원 → 밤, 니트 위 솜사탕 볼) → 니트 위 솜사탕 볼 장면.
 * 볼을 누르면 솜사탕 막대 영상, 끝나면 "다른 서랍 / 단서 찾기" 두 갈래. 아래는 서랍 속 진열장과 단서 넷.
 * 어디서 들어오든, 서랍 고르기 판에서 이 서랍을 다시 골라도 서랍 열리는 영상부터 시작한다(가챠팝 서랍 페이지와 같다).
 * 코드의 world는 놀이공원 영상, door는 밤 영상이다.
 * 움직임은 시험 페이지(아티팩트)의 스크립트를 그대로 옮겼다. 화면 규칙은 WakppopDrawer.css.
 */
const P = "/wakppop-drawer/";
const game = SITE.games.wakppop;

export default function WakppopDrawer() {
  const root = useRef<HTMLDivElement>(null);
  const back = useRef(() => {});

  useEffect(() => {
    const r = root.current;
    if (!r) return;
    const $ = <T extends HTMLElement>(id: string) => r.querySelector<T>(`#wpd-${id}`)!;
    const m = $<HTMLElement>("m"), world = $<HTMLVideoElement>("world"), door = $<HTMLVideoElement>("door"), film = $<HTMLVideoElement>("film"),
      ball = $<HTMLButtonElement>("ball"), sound = $<HTMLButtonElement>("sound"), again = $<HTMLButtonElement>("again"),
      contact = $<HTMLElement>("contact"), closeFilm = $<HTMLVideoElement>("closeFilm"),
      about = $<HTMLElement>("about"), whisper = $<HTMLElement>("whisper"), open = $<HTMLVideoElement>("open"), openSound = $<HTMLAudioElement>("openSound");
    const glints = [...r.querySelectorAll<HTMLElement>(".glint")];
    let timers: number[] = [], muted = true, busy = false, alive = true;
    const loops: number[] = [];
    const later = (f: () => void, ms: number) => { timers.push(window.setTimeout(f, ms)); };
    // 페이지를 떠나면(개발 중 두 번 실행될 때도) 붙인 동작을 모두 뗀다
    const ac = new AbortController();
    const on = (el: EventTarget, type: string, f: EventListener) => el.addEventListener(type, f, { signal: ac.signal });
    m.className = "wpd-m";

    // 놀이공원 영상이 끝나면 밤 영상이 이어진다. 밤 영상이 니트 위 볼로 다가가 끝나면 빛이 화면을 채운다
    const dive = () => {
      if (m.classList.contains("dive") || m.classList.contains("scene")) return;
      door.currentTime = 0; door.muted = muted;
      door.play().then(() => m.classList.add("dive")).catch(() => {
        door.muted = true; door.play().then(() => m.classList.add("dive")).catch(() => { if (alive) arrive(); });
      });
    };
    // 영상이 끝나고 볼 장면이 자리 잡으면 두 갈래(다른 서랍 / 단서 찾기)를 띄운다. 볼은 그대로 눌러 볼 수 있다
    const offer = () => { if (!busy && m.classList.contains("scene")) m.classList.add("ask"); };
    const arrive = () => {
      if (!alive) return;
      m.classList.add("flash");
      requestAnimationFrame(() => requestAnimationFrame(() => { m.classList.remove("dive", "flash"); m.classList.add("scene"); later(knocking, 2600); later(offer, 4500); }));
    };
    // 안에서 막대사탕이 껍질을 톡톡 두드린다. 두드린 자리가 잠깐 하얗게 비친다
    // 짧은 소리는 Web Audio로 낸다. 아이폰은 손길 없이(타이머로) 새 audio 요소를 재생하지 못하고 음량도 바꿀 수 없어서,
    // 손이 닿을 때 한 번 깨워 둔 소리 판에 미리 읽어 둔 소리를 얹는다. 무음 스위치를 켜 둬도 영상처럼 들리게 한다
    const nav = navigator as Navigator & { audioSession?: { type: string } };
    if (nav.audioSession) nav.audioSession.type = "playback";
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const load = (f: string) => fetch(P + f).then((res) => res.arrayBuffer()).then((b) => ctx.decodeAudioData(b)).catch(() => null);
    let knocks: (AudioBuffer | null)[] = [], tickBuf: AudioBuffer | null = null;
    Promise.all(["knock1.mp3", "knock2.mp3", "knock3.mp3", "tick.mp3"].map(load)).then((b) => { knocks = b.slice(0, 3); tickBuf = b[3]; });
    const wake = () => { if (ctx.state !== "running") ctx.resume().catch(() => {}); };
    const blip = (buf: AudioBuffer | null, volume: number, rate = 1) => {
      if (!buf || ctx.state !== "running") return;
      const src = ctx.createBufferSource(), gain = ctx.createGain();
      src.buffer = buf; src.playbackRate.value = rate; gain.gain.value = volume;
      src.connect(gain).connect(ctx.destination); src.start();
    };
    const spots = [[39, -1], [17, 11], [60, 9], [28, 26], [52, 27], [8, 32], [70, 30]];
    let lastSpot = -1, g = 0;
    // 볼 장면이 화면에서 거의 벗어나면(단서 찾기로 내려가면) 두드리는 소리와 움직임을 멈춘다. 다시 올라오면 이어진다
    let away = false;
    const seen = new IntersectionObserver(([e]) => { away = e.intersectionRatio < .35; }, { threshold: [0, .35, 1] });
    seen.observe(m);
    const hit = (power: number, light: boolean, roll = 0) => {
      if (busy || away || !m.classList.contains("scene")) return;
      if (roll) {
        const x = 1.1 * roll, rot = 4.5 * roll;
        ball.animate([{ transform: "none" }, { transform: `translate(${x}%, ${-.5 * power}%) rotate(${rot}deg)`, offset: .3 }, { transform: `translate(${x * .25}%, 0) rotate(${rot * .25}deg)`, offset: .75 }, { transform: "none" }], { duration: 900, easing: "ease-in-out" });
        contact.animate([{ transform: "none" }, { transform: `translateX(${x * 1.8}%)`, offset: .3 }, { transform: "none" }], { duration: 900, easing: "ease-in-out" });
      } else {
        ball.animate([{ transform: "none" }, { transform: `translateY(${-1 * power}%) scale(${1 + .018 * power}, ${1 - .012 * power})`, offset: .3 }, { transform: "translateY(0) scale(.996, 1.004)", offset: .7 }, { transform: "none" }], { duration: 230, easing: "ease-out" });
        contact.animate([{ opacity: 1 }, { opacity: .55, offset: .3 }, { opacity: 1 }], { duration: 230 });
      }
      let n; do n = Math.floor(Math.random() * spots.length); while (n === lastSpot); lastSpot = n;
      const el = glints[g++ % glints.length]; el.style.left = spots[n][0] + "%"; el.style.top = spots[n][1] + "%";
      el.animate([{ opacity: 0 }, { opacity: light ? .95 : .55 + .3 * Math.random(), offset: .2 }, { opacity: 0 }], { duration: light ? 750 : 520, easing: "ease-out" });
      if (muted) return;
      blip(knocks[Math.floor(Math.random() * knocks.length)] ?? null, Math.min(1, .3 + .45 * power), .9 + Math.random() * .2);
      if (light) blip(tickBuf, .12);
    };
    // 두드리는 박자: 매번 조금씩 다르게. 가끔 한 번은 옆으로 살짝 구른다
    const rhythms = [[0, 260], [0, 230, 470], [0, 900, 1150], [0, 320, 1350, 1580, 1820], [0, 180], [0, 600, 820, 1050]];
    const knocking = () => {
      const beats = rhythms[Math.floor(Math.random() * rhythms.length)], side = Math.random() < .5 ? -1 : 1;
      const rollAt = Math.random() < .4 ? 1 + Math.floor(Math.random() * (beats.length - 1)) : -1;
      beats.forEach((t, i) => {
        const last = i === beats.length - 1, jitter = i ? (Math.random() - .5) * 90 : 0;
        later(() => hit(.65 + Math.random() * .4 + (last ? .2 : 0), last && beats.length > 2, i === rollAt ? side : 0), t + jitter);
      });
      later(knocking, 8500 + Math.random() * 4500);
    };
    on(door, "ended", arrive);
    // 처음: 책상 서랍이 열리고, 그 빛 속에서 놀이공원 영상이 이어진다
    const toWorld = () => {
      if (!alive || !m.classList.contains("opening")) return;
      m.classList.remove("opening"); world.currentTime = 0; world.muted = muted;
      world.play().catch(() => { world.muted = true; world.play().catch(() => {}); });
    };
    const begin = () => {
      m.classList.add("opening"); open.currentTime = 0;
      open.play().then(() => { if (!muted) { openSound.currentTime = 0; openSound.play().catch(() => {}); } }).catch(toWorld);
    };
    on(open, "ended", toWorld);
    on(world, "ended", dive);
    on(world, "click", () => { if (world.ended) dive(); });
    const start = () => {
      timers.forEach(clearTimeout); timers = []; busy = false;
      window.scrollTo(0, 0); m.className = "wpd-m"; closeFilm.pause(); film.pause(); film.currentTime = 0; door.pause(); door.currentTime = 0;
      world.pause(); world.currentTime = 0; open.pause(); openSound.pause();
      begin();
    };
    const remember = () => { try { sessionStorage.setItem("letpang-sound", muted ? "off" : "on"); } catch {} };
    // 화면 어디든 손이 닿으면 소리 판을 깨운다(소리 켜기 버튼도 여기서 함께 깨어난다)
    for (const type of ["pointerdown", "touchend", "keydown"]) on(document, type, wake);
    wake();
    on(sound, "click", () => {
      muted = !muted; world.muted = door.muted = muted; sound.textContent = muted ? "소리 켜기" : "소리 끄기"; remember();
      if (muted) openSound.pause();
    });
    on(again, "click", start);
    // 한 번 누르면 바로 영상
    on(ball, "click", () => {
      if (busy) return;
      busy = true; m.classList.remove("ask"); film.currentTime = 0; film.muted = false;
      muted = false; world.muted = false; sound.textContent = "소리 끄기"; remember();
      film.play().then(() => m.classList.add("playing")).catch(() => {
        film.muted = true; film.play().then(() => m.classList.add("playing")).catch(() => { busy = false; });
      });
    });
    // 영상이 끝나면 마지막 장면을 잠깐 그대로 두었다가, 두 갈래를 묻는다
    on(film, "ended", () => later(() => m.classList.add("ask", "seen"), 900));
    const settle = () => { m.classList.remove("playing"); film.currentTime = 0; busy = false; };
    // 단서 찾기: 장면이 천천히 어두워지며 가라앉고, 화면이 서랍 속 진열장까지 내려간다 (머리글 높이만큼 덜 내려간다)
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
    // 다른 서랍: 열린 서랍이 도로 닫히고, 닫힌 책상 위에 서랍 고르기 판이 뜬다(가챠팝 서랍 페이지와 같다)
    on($("toDrawer"), "click", () => {
      m.classList.remove("ask"); m.classList.add("dark");
      timers.forEach(clearTimeout); timers = [];
      later(() => {
        closeFilm.currentTime = 0; closeFilm.play().catch(() => {});
        m.classList.remove("scene", "playing", "dark"); m.classList.add("closing"); film.currentTime = 0;
      }, 450);
    });
    on(closeFilm, "ended", () => m.classList.add("pick"));
    // 이 서랍 다시 열기: 고르기 판을 닫고 서랍 열리는 영상부터 다시 본다
    back.current = start;
    // 세계관 페이지에서 소리를 켜 두었으면 여기서도 켠 채로 시작한다(서랍을 누른 손길이 있어 소리 재생이 허락된다)
    try { if (sessionStorage.getItem("letpang-sound") === "on") { muted = false; sound.textContent = "소리 끄기"; } } catch {}
    begin();

    // 서랍 속 단서 넷: 쪽지, 금 간 볼의 별, 말랑한 마카롱, 캡슐 뚜껑. 가끔 저절로 움직이고, 손이 닿으면 한마디만 남긴다
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches, tall = matchMedia("(max-aspect-ratio: 4/5)");
    type Kind = "note" | "ball" | "mac" | "lid";
    const words: Record<Kind, string> = { note: "2시 22분. 또 깼다.", ball: "주황 별. 어디서 봤더라.", mac: "아직 말랑해. 방금 누가 눌렀나 봐.", lid: "뚜껑만 남았어. 안에 있던 건 어디 갔을까." };
    const moves: Record<Kind, (k: number) => Keyframe[]> = {
      // 쪽지: 종이만 오려 두었다. 움직이지 않고, 불빛이 스친 듯 종이가 밝아졌다 가물거리며 꺼진다(아주 살짝 들뜬다)
      note: (k) => [[0, 0], [1, .9], [.55, .6], [1, 1], [.35, .5], [0, 0]].map(([b, gg], i) => ({
        transform: `scale(${1 + .012 * gg * Math.min(k, 1.5)})`,
        filter: `brightness(${(1 + .2 * b * Math.min(k, 1.5)).toFixed(3)}) drop-shadow(0 0 ${(14 * b * Math.min(k, 1.5)).toFixed(1)}px rgba(255,226,180,${(.75 * b).toFixed(2)}))`,
        offset: [0, .15, .32, .5, .75, 1][i],
      })),
      // 볼: 별이 반짝일 때 움찔 떤다. 떨리는 동안 조금 커진 채라 뒤의 원래 볼이 드러나지 않는다
      ball: (k) => [[0, 0], [.03, 1.2], [.035, -1], [.03, .7], [.025, -.3], [0, 0]].map(([gg, rot]) => ({ transform: `scale(${1 + gg * Math.min(k, 1.5)}) rotate(${rot * k}deg)` })),
      mac: (k) => [{ transform: "none" }, { transform: `scale(${1 + .08 * k}, 1)`, offset: .25 }, { transform: `scale(1, ${1 + .06 * k})`, offset: .5 }, { transform: `scale(${1 + .035 * k}, ${1 + .01 * k})`, offset: .75 }, { transform: "none" }],
      // 뚜껑: 아래 둥근 바닥을 축으로 흔들린다. 밑에는 뚜껑을 지운 바탕 조각이 깔려 있다
      lid: (k) => (tall.matches ? [0, -3.5, 2.8, -1.6, .6, 0] : [0, -7, 5, -3, 1.2, 0]).map((rot) => ({ transform: `rotate(${rot * k}deg)` })),
    };
    const time: Record<Kind, number> = { note: 1800, ball: 520, mac: 800, lid: 1000 };
    const play = (kind: Kind, k: number) => {
      if (still) return;
      about.querySelectorAll<HTMLElement>(`.clue.${kind}`).forEach((el) => {
        el.animate(moves[kind](k), { duration: time[kind] * (k > 1 ? 1.15 : 1), easing: "ease-in-out" });
        const glow = el.querySelector("i");
        if (glow) glow.animate([{ opacity: 0, scale: .6 }, { opacity: Math.min(1, .55 * k), scale: 1, offset: .25 }, { opacity: 0, scale: 1.1 }], { duration: kind === "note" ? 1400 : 900, easing: "ease-out" });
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
      play(kind, kind === "ball" ? 2.2 : 1.8);
      whisper.textContent = words[kind]; whisper.classList.add("show");
      clearTimeout(hush); hush = window.setTimeout(() => whisper.classList.remove("show"), 3800);
    }));
    // 저절로: 별과 쪽지는 비슷한 주기로 번갈아, 마카롱과 뚜껑은 그보다 드물게
    const every = (kind: Kind, k: number, first: number, gap: number) => {
      const go = () => { if (!alive) return; play(kind, k); loops.push(window.setTimeout(go, gap + Math.random() * 1500)); };
      loops.push(window.setTimeout(go, first));
    };
    every("ball", 1, 1200, 6000); every("note", 1, 4400, 6200); every("mac", .5, 9000, 14000); every("lid", .5, 15500, 16000);
    // 2시 22분이면 쪽지가 계속 밝다
    const tick = () => { const d = new Date(); about.classList.toggle("now", d.getHours() % 12 === 2 && d.getMinutes() === 22); };
    tick(); const clock = window.setInterval(tick, 20000);

    return () => {
      alive = false; ac.abort(); seen.disconnect(); ctx.close().catch(() => {});
      timers.forEach(clearTimeout); loops.forEach(clearTimeout); clearTimeout(hush); clearInterval(clock);
      for (const v of [open, openSound, world, door, film, closeFilm]) v.pause();
    };
  }, []);

  const store = (
    <>
      <a href={game.appStoreUrl} target="_blank" rel="noopener noreferrer">App Store</a>
      <a href={game.playStoreUrl} target="_blank" rel="noopener noreferrer">Google Play</a>
    </>
  );

  return (
    <div className="wpd" ref={root}>
      <section className="wpd-m" id="wpd-m" aria-label="왁뿌팝 서랍">
        <video className="world" id="wpd-world" src={`${P}park.mp4`} poster={`${P}park-poster.jpg`} muted playsInline preload="auto" />
        <video className="door" id="wpd-door" src={`${P}night.mp4`} muted playsInline preload="auto" />
        <video className="open" id="wpd-open" src={`${P}drawer.mp4`} poster={`${P}drawer-poster.jpg`} muted playsInline preload="auto" />
        <audio id="wpd-openSound" src={`${P}drawer-sound.mp3`} preload="auto" />
        <video className="close" id="wpd-closeFilm" src={`${P}drawer-close.mp4`} muted playsInline preload="auto" />
        <div className="blur" aria-hidden="true" />
        <div className="box">
          <img className="plate" src={`${P}plate.jpg`} alt="" />
          <img className="shadow" src={`${P}shadow.jpg`} alt="" />
          <i className="contact" id="wpd-contact" aria-hidden="true" />
          <video className="film" id="wpd-film" src={`${P}stick.mp4`} playsInline preload="auto" />
          <button className="ball" id="wpd-ball" type="button" aria-label="왁뿌볼">
            <img src={`${P}ball.webp`} alt="" draggable={false} /><i className="glint" /><i className="glint" /><i className="glint" />
          </button>
        </div>
        <div className="light" aria-hidden="true" />
        <p className="top first" aria-hidden="true">두 번째 기억</p>
        <div className="top"><DrawerStep current={2} /></div>
        <p className="note">놀이공원 다녀온 날, 주머니에 있었어.</p>
        <div className="night" aria-hidden="true" />
        <div className="choice" role="group" aria-label="다음으로">
          <button type="button" id="wpd-toDrawer">다른 서랍 열어 보기</button>
          <button type="button" id="wpd-toClues">서랍 속 단서 찾기</button>
        </div>
        <DrawerPicker current={2} onBack={() => back.current()} />
        <p className="links"><a href="#wpd-about">왁뿌팝</a><span aria-hidden="true">·</span>{store}</p>
        <div className="bar">
          <button type="button" id="wpd-sound">소리 켜기</button>
          <button type="button" id="wpd-again">처음부터</button>
        </div>
      </section>

      <section className="about" id="wpd-about" aria-labelledby="wpd-about-title">
        <div className="stage">
          <div className="frame">
            <picture>
              <source media="(max-aspect-ratio: 4/5)" srcSet={`${P}shelf-tall.webp`} />
              <img src={`${P}shelf-wide.webp`} alt="밤에 열린 서랍. 벨벳 칸마다 왁스 장난감이 놓여 있고, 가운데 한 칸은 비어 있다" loading="lazy" />
            </picture>
            <div className="clues w">
              <Clue kind="note" label="쪽지" src="clue-w-note.webp" box="57.413 12.044 15.625 21.484" halo />
              <Patch src="patch-w-lid.webp" box="65.08 69.727 7.922 14.844" />
              <Clue kind="lid" label="캡슐 뚜껑" src="clue-w-lid.webp" box="65.698 70.898 6.686 12.5" />
              <Clue kind="mac" label="말랑한 마카롱" src="clue-w-mac.webp" box="45.64 65.56 8.794 16.016" />
              <Clue kind="ball" label="금 간 볼" src="clue-w-ball.webp" box="59.92 38.607 9.884 17.708" spark="65.4 58.8" />
            </div>
            <div className="clues t">
              <Clue kind="note" label="쪽지" src="clue-t-note.webp" box="51.618 52.792 27.902 16.25" halo />
              <Patch src="patch-t-lid.webp" box="79.52 26.958 20.368 9.375" />
              <Clue kind="lid" label="캡슐 뚜껑" src="clue-t-lid.webp" box="79.52 26.958 20.368 9.375" />
              <Clue kind="mac" label="말랑한 마카롱" src="clue-t-mac.webp" box="68.862 47.667 17.634 11" />
              <Clue kind="ball" label="금 간 볼" src="clue-t-ball.webp" box="44.141 43 17.411 12.167" spark="70.5 40.4" />
            </div>
          </div>
        </div>
        <div className="copy">
          <h1 id="wpd-about-title">왁뿌팝</h1>
          <p className="hint">왁뿌팝 어딘가에, 이 서랍의 이야기가 숨어 있어요.</p>
          <p className="count" id="wpd-count" aria-live="polite" />
          <p className="whisper" id="wpd-whisper" aria-live="polite" />
          <div className="stores">{store}</div>
          <p className="fine">무료 · 광고와 선택형 인앱 구매가 있어요</p>
        </div>
        <div className="outside">
          <h2>게임 소개</h2>
          <p>왁뿌팝은 왁뿌볼(왁스볼)을 깨고, 말랑이를 누르고, 슬라임을 늘리고, 키캡 소리를 듣는 ASMR 장난감 게임이에요. 미니게임도 함께 들어 있어요. iPhone과 Android에서 무료로 받을 수 있어요.</p>
        </div>
      </section>
    </div>
  );
}

const pos = (box: string) => { const [left, top, width, height] = box.split(" "); return { left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }; };

function Clue({ kind, label, src, box, halo, spark }: { kind: string; label: string; src: string; box: string; halo?: boolean; spark?: string }) {
  const [sx, sy] = spark?.split(" ") ?? [];
  return (
    <button type="button" className={`clue ${kind}`} data-kind={kind} style={pos(box)} aria-label={label}>
      <img src={P + src} alt="" />
      {halo && <i className="halo" />}
      {spark && <i className="spark" style={{ left: `${sx}%`, top: `${sy}%` }} />}
    </button>
  );
}

function Patch({ src, box }: { src: string; box: string }) {
  return <img className="patch" src={P + src} alt="" style={pos(box)} />;
}
