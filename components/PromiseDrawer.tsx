"use client";
/* 장면 그림은 영상과 같은 자리에 겹쳐야 해서 next/image 대신 그냥 img를 쓴다 */
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import Link from "next/link";
import { DrawerPicker } from "./MemoryDrawers";
import "./GachapopDrawer.css";
import "./PromiseDrawer.css";

/**
 * 여섯 번째 서랍 '약속한 밤'(한국어). 책상 서랍이 열리는 영상 → 2시 22분, 아이 손이 스탠드를 켜는 영상
 * → 쪽지를 쓰고("같이"만 보인다) 캡슐에 넣는 영상 → 그 마지막 장면. 캡슐을 누르면 쪽지 쓰는 영상을 다시 본다.
 * 앱이 없는 칸이라 아래에 진열장이 없다. "서랍 속 단서 찾기"를 누르면 그 장면에서 바로 찾는다:
 * 물건(시계·스탠드·장난감·크레파스)을 누르면 앞 서랍들과 이어지는 속삭임이 뜬다.
 * 흐름과 화면 규칙, 모양(GachapopDrawer.css의 .gpd)은 가챠팝 서랍을 그대로 따른다.
 */
const P = "/promise-drawer/";
// 마지막 장면에서 누르는 자리: 앞 서랍들과 이어지는 속삭임. 자리는 장면 상자(.box)의 % (왼쪽 위 너비 높이)
const SPOTS = [
  { at: "76 33 19 12", label: "시계", say: "2시 22분. 그때부터였어." },
  { at: "8 14 23 25", label: "스탠드", say: "이 불을 처음 켠 밤." },
  { at: "35 59 14 13", label: "푸딩 강아지", say: "낮에 이 애가 가져갔어." },
  { at: "55 62 14 10", label: "솜사탕 볼", say: "놀이공원에서 온 애." },
  { at: "26 71 10 11", label: "무지개 공", say: "선반 위에 있던 그 공." },
  { at: "58 87 22 8", label: "크레파스", say: "글자 하나가 틀렸대." },
];

export default function PromiseDrawer() {
  const root = useRef<HTMLDivElement>(null);
  const back = useRef(() => {});

  useEffect(() => {
    const r = root.current;
    if (!r) return;
    const $ = <T extends HTMLElement>(id: string) => r.querySelector<T>(`#gpd-${id}`)!;
    const m = $<HTMLElement>("m"), day = $<HTMLVideoElement>("day"), night = $<HTMLVideoElement>("night"), film = $<HTMLVideoElement>("film"), closeFilm = $<HTMLVideoElement>("closeFilm"), open = $<HTMLVideoElement>("open"), openSound = $<HTMLAudioElement>("openSound"),
      capsule = $<HTMLButtonElement>("capsule"), sound = $<HTMLButtonElement>("sound"), again = $<HTMLButtonElement>("again");
    let timers: number[] = [], muted = true, busy = false, alive = true;
    const later = (f: () => void, ms: number) => { timers.push(window.setTimeout(f, ms)); };
    const ac = new AbortController();
    const on = (el: EventTarget, type: string, f: EventListener) => el.addEventListener(type, f, { signal: ac.signal });
    const play = (v: HTMLVideoElement) => { v.muted = muted; return v.play().catch(() => { v.muted = true; return v.play().catch(() => {}); }); };
    m.className = "gpd-m";

    // 불 켜는 영상이 끝나면 쪽지 영상으로, 그 영상이 끝나면 빛이 번지며 마지막 장면이 남는다
    const toNight = () => { if (!alive) return; night.currentTime = 0; m.classList.add("night-on"); play(night); };
    const offer = () => { if (!busy && m.classList.contains("scene")) m.classList.add("ask"); };
    const arrive = () => {
      if (!alive || m.classList.contains("scene")) return;
      m.classList.add("flash");
      requestAnimationFrame(() => requestAnimationFrame(() => { m.classList.remove("flash", "night-on"); m.classList.add("scene"); later(offer, 4500); }));
    };
    // 처음: 책상 서랍이 열리고(다른 서랍 페이지와 같은 영상), 그 빛 속에서 2시 22분의 책상이 이어진다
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
    // 캡슐을 누르면 쪽지를 쓰고 캡슐에 넣는 영상을 다시 본다
    on(capsule, "click", () => {
      if (busy) return;
      busy = true; say.classList.remove("show"); m.classList.remove("ask", "hunt"); muted = false; sound.textContent = "소리 끄기"; remember();
      film.currentTime = 0;
      play(film).then(() => { if (!film.paused) m.classList.add("playing"); else busy = false; });
    });
    // 단서 찾기: 갈래 단추가 물러나고 장면이 그대로 남는다. 물건을 누르면 속삭임이 잠깐 뜨고, 찾은 수를 센다
    const say = $<HTMLElement>("say"), count = $<HTMLElement>("count");
    const spots = Array.from(r.querySelectorAll<HTMLButtonElement>(".spot"));
    let hush = 0;
    on($("toClues"), "click", () => { m.classList.remove("ask"); m.classList.add("hunt"); });
    on($("huntEnd"), "click", () => { say.classList.remove("show"); m.classList.remove("hunt"); m.classList.add("ask"); });
    spots.forEach((b) => on(b, "click", () => {
      if (busy || !m.classList.contains("hunt")) return;
      // 누르면 물건이 통 하고 튀고, 별이 커지며 흩어진다
      b.querySelector(".piece")?.animate([{ scale: "1", rotate: "0deg" }, { scale: "1.14", rotate: "-4deg", offset: .3 }, { scale: ".97", rotate: "3deg", offset: .6 }, { scale: "1", rotate: "0deg" }], { duration: 620, easing: "ease-out" });
      if (!b.classList.contains("found")) b.querySelector("i")?.animate([{ opacity: 1, scale: "1", rotate: "0deg" }, { opacity: 0, scale: "2.6", rotate: "90deg" }], { duration: 520, easing: "ease-out" });
      b.classList.add("found");
      const n = spots.filter((x) => x.classList.contains("found")).length;
      count.textContent = n === spots.length ? "다 찾았어요" : `단서 ${n} / ${spots.length}`;
      say.textContent = b.dataset.say ?? ""; say.classList.add("show");
      clearTimeout(hush); hush = window.setTimeout(() => say.classList.remove("show"), 3600);
    }));
    on(film, "ended", () => later(() => { m.classList.remove("playing"); film.currentTime = 0; busy = false; m.classList.add("ask", "seen"); }, 900));
    // 다른 서랍: 장면이 어두워지고 책상 서랍이 닫힌 뒤, 서랍 고르기 판이 뜬다
    on($("toDrawer"), "click", () => {
      m.classList.remove("ask"); m.classList.add("dark");
      timers.forEach(clearTimeout); timers = [];
      later(() => {
        closeFilm.currentTime = 0; closeFilm.play().catch(() => m.classList.add("pick"));
        m.classList.remove("playing", "scene", "dark"); film.currentTime = 0; busy = false; m.classList.add("closing");
      }, 450);
    });
    on(closeFilm, "ended", () => m.classList.add("pick"));
    // 이 서랍 다시 열기: 고르기 판을 닫고 서랍 열리는 영상부터 다시 본다
    back.current = start;
    try { if (sessionStorage.getItem("letpang-sound") === "on") { muted = false; sound.textContent = "소리 끄기"; } } catch {}
    begin();
    return () => { alive = false; ac.abort(); timers.forEach(clearTimeout); clearTimeout(hush); };
  }, []);

  return (
    <div className="gpd ppd" ref={root}>
      <section className="gpd-m" id="gpd-m" aria-label="약속한 밤 서랍">
        <video className="day" id="gpd-day" src={`${P}light.mp4`} poster={`${P}light-poster.jpg`} muted playsInline preload="auto" />
        <video className="night" id="gpd-night" src={`${P}note.mp4`} muted playsInline preload="auto" />
        <video className="open" id="gpd-open" src="/wakppop-drawer/drawer.mp4" poster="/wakppop-drawer/drawer-poster.jpg" muted playsInline preload="auto" />
        <audio id="gpd-openSound" src="/wakppop-drawer/drawer-sound.mp3" preload="auto" />
        <video className="close" id="gpd-closeFilm" src="/wakppop-drawer/drawer-close.mp4" muted playsInline preload="none" />
        <div className="blur" aria-hidden="true" />
        <div className="box">
          <img className="plate" src={`${P}plate.jpg`} alt="" />
          <video className="film" id="gpd-film" src={`${P}note.mp4`} playsInline preload="auto" />
          {SPOTS.map((sp) => {
            const [l, t, w, h] = sp.at.split(" ").map(Number);
            // 물건 조각: 같은 장면 그림(가로 100%, 세로 133.33%, 위로 16.67% 올라간 자리)을 이 칸만큼만 겹쳐 보여 주고, 그 조각만 살짝 움직인다
            const piece = { backgroundImage: `url(${P}plate.jpg)`, backgroundSize: `${10000 / w}% ${13333.4 / h}%`, backgroundPosition: `${(l / (100 - w)) * 100}% ${((t + 16.667) / (133.334 - h)) * 100}%` };
            return <button key={sp.label} className="spot" type="button" aria-label={sp.label} data-say={sp.say} style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` }}><span className="piece" style={piece} aria-hidden="true" /><i aria-hidden="true" /></button>;
          })}
          <button className="capsule" id="gpd-capsule" type="button" aria-label="쪽지가 든 캡슐"><i aria-hidden="true" /></button>
        </div>
        <div className="light" aria-hidden="true" />
        <p className="top">여섯 번째 기억</p>
        <p className="note">그날, 약속했어요.</p>
        <div className="dim" aria-hidden="true" />
        <p className="say" id="gpd-say" aria-live="polite" />
        <div className="choice" role="group" aria-label="다음으로">
          <button type="button" id="gpd-toDrawer">다른 서랍 열어 보기</button>
          <button type="button" id="gpd-toClues">서랍 속 단서 찾기</button>
        </div>
        <div className="hunting">
          <p><span id="gpd-count" aria-live="polite">단서 0 / {SPOTS.length}</span><span aria-hidden="true"> · </span>장면 속 물건을 눌러 보세요</p>
          <button type="button" id="gpd-huntEnd">그만 찾기</button>
        </div>
        <DrawerPicker current={6} onBack={() => back.current()} />
        <p className="links"><Link href="/about">세계관</Link></p>
        <div className="bar">
          <button type="button" id="gpd-sound">소리 켜기</button>
          <button type="button" id="gpd-again">처음부터</button>
        </div>
      </section>
    </div>
  );
}
