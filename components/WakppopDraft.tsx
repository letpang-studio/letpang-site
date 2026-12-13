"use client";
import { useEffect, useRef, useState } from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import { SITE } from "@/lib/site";
import styles from "./WakppopDraft.module.css";

const dir = "/draft/wakppop/";
type Item = { id: string; kind: "film" | "ball" | "soft" | "slime"; note?: string };
// 왁뿌볼 6, 말랑이 2, 슬라임 2
const items: Item[] = [
  { id: "cotton", kind: "film", note: "놀이공원 다녀온 날, 주머니에 있었어." }, { id: "ball-mint-choco-photo", kind: "ball" }, { id: "ball-lavender-photo", kind: "ball", note: "불을 끄면 더 잘 보여." },
  { id: "ball-lemon-photo", kind: "ball" }, { id: "ball-dujjonku-photo", kind: "ball" }, { id: "ball-rainbow", kind: "ball", note: "2시 22분. 또 깼다." },
  { id: "marshmallow", kind: "soft" }, { id: "paw", kind: "soft", note: "고양이는 다 봤을 텐데." },
  { id: "slime-soap", kind: "slime", note: "욕조에 두고 온 줄 알았어." }, { id: "slime-watermelon-sherbet", kind: "slime" },
];
const cracks = ["M52 4 L49 13 L53 20 L47 29 L54 37 L50 46 L56 55", "M50 46 L41 48 L36 55 L27 57 L22 66 L12 69 M36 55 L33 45 L35 38", "M56 55 L64 57 L69 64 L77 66 L81 75 L91 77 M56 55 L53 66 L57 74 L54 83 L58 92 M69 64 L73 55 L78 50"];
const shards = ["50% 50%,50% 0,100% 0,100% 30%", "50% 50%,100% 30%,100% 80%", "50% 50%,100% 80%,100% 100%,55% 100%", "50% 50%,55% 100%,0 100%,0 70%", "50% 50%,0 70%,0 20%", "50% 50%,0 20%,0 0,50% 0"];
const fly = [[70, -90, 50], [120, 10, 80], [70, 110, -60], [-60, 120, 70], [-125, 20, -80], [-75, -95, -50]];

export default function WakppopDraft() {
  const [phase, setPhase] = useState<"desk" | "zoom" | "play">("desk"); // 책상 → 빛나는 서랍으로 다가감 → 꺼낸 것 하나
  const [index, setIndex] = useState(0);
  const [hits, setHits] = useState(0);
  const [dark, setDark] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [playing, setPlaying] = useState(false);
  const film = useRef<HTMLVideoElement>(null);
  const el = useRef<HTMLElement>(null);
  const start = useRef({ x: 0, y: 0 });
  const sounds = useRef<Record<string, HTMLAudioElement>>({});
  const idle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const game = SITE.games.wakppop;
  const item = items[index];
  const broken = item.kind === "ball" && hits >= 3;

  const play = (name: string, volume: number) => {
    const a = (sounds.current[name] ??= new Audio(`${dir}${name}.mp3`));
    a.volume = volume; a.currentTime = 0; void a.play().catch(() => {});
  };
  // 작은 것들은 불이 꺼진 사이에만 움직인다: 잠깐 어두워졌다 밝아지면 다른 것이 놓여 있다
  const swap = () => {
    setLeaving(true);
    setTimeout(() => setDark(true), 200);
    setTimeout(() => { setLeaving(false); setPlaying(false); setIndex((i) => (i + 1 + Math.floor(Math.random() * (items.length - 1))) % items.length); setHits(0); }, 620);
    setTimeout(() => setDark(false), 960);
  };
  const touch = () => { clearTimeout(idle.current); idle.current = setTimeout(swap, 22000); };
  useEffect(() => {
    setIndex(Number(new URLSearchParams(location.search).get("first")) || 0); // 시험 중: 처음엔 솜사탕 볼
    const a = setTimeout(() => setPhase((p) => p === "play" ? p : "zoom"), 1700), b = setTimeout(() => { setPhase("play"); touch(); }, 3500);
    return () => { clearTimeout(a); clearTimeout(b); clearTimeout(idle.current); };
  }, []);

  // 한 번 누르면 바로 연출 영상. 끝나면 불이 꺼지고 다음 것이 놓인다.
  const playFilm = () => {
    const v = film.current; if (!v || playing) return;
    clearTimeout(idle.current); setPlaying(true); v.currentTime = 0; v.muted = false;
    v.play()?.catch(() => { v.muted = true; v.play()?.catch(() => setPlaying(false)); });
  };
  const hit = () => {
    touch();
    play(hits === 2 ? "burst" : "crack", hits === 2 ? .5 : .35);
    el.current?.animate([{ transform: "translateX(0) rotate(0)" }, { transform: "translateX(-7px) rotate(-3deg)" }, { transform: "translateX(6px) rotate(2deg)" }, { transform: "translateX(0) rotate(0)" }], { duration: 260 });
    setHits(hits + 1);
    if (hits === 2) setTimeout(swap, 1300);
  };
  // 말랑이는 누른 자리로 눌리고, 슬라임은 끄는 쪽으로 늘어난다. 손을 떼면 튕겨 돌아온다.
  const press = (e: React.PointerEvent<HTMLElement>, first = false) => {
    const t = el.current; if (!t || (!first && !e.buttons)) return;
    touch();
    if (first) { e.currentTarget.setPointerCapture(e.pointerId); start.current = { x: e.clientX, y: e.clientY }; play("squish", .4); }
    t.style.transition = "transform .09s ease-out";
    if (item.kind === "slime") {
      const dx = e.clientX - start.current.x, dy = e.clientY - start.current.y, d = Math.min(Math.hypot(dx, dy), 220), a = Math.atan2(dy, dx) * 180 / Math.PI;
      t.style.transform = `translate(${dx * .25}px, ${dy * .25}px) rotate(${a}deg) scale(${1 + d / 190}, ${1 - d / 520}) rotate(${-a}deg)`;
    } else {
      const box = t.getBoundingClientRect(), x = (e.clientX - box.left) / box.width - .5, y = (e.clientY - box.top) / box.height - .5;
      t.style.transform = `translate(${x * -16}px, ${10 - y * 10}px) scale(${1.12 - Math.abs(x) * .1}, ${.84 + Math.abs(y) * .08}) skewX(${x * 9}deg)`;
    }
  };
  const release = () => { const t = el.current; if (!t) return; t.style.transition = "transform .8s cubic-bezier(.2, 2.4, .35, 1)"; t.style.transform = ""; };
  const src = `${dir}${item.id}.webp`;

  return (
    <section className={`${styles.page} ${styles[phase]}`} onClick={() => { if (phase !== "play") { setPhase("play"); touch(); } }}>
      <div className={styles.desk} aria-hidden="true"><img className={styles.blur} src={`${dir}desk-night.jpg`} alt="" /><img className={styles.photo} src={`${dir}desk-night.jpg`} alt="" /></div>
      <div className={styles.dust} aria-hidden="true" />
      <div className={styles.scene}>
        <p className={styles.eyebrow}>서랍 · 왁뿌팝</p>
        <h1>서랍에서 하나 꺼냈어요.</h1>
        <div className={`${styles.stage} ${leaving ? styles.leaving : ""}`}>
          <div className={styles.lamp} aria-hidden="true" />
          {phase === "play" && (broken
            ? <div key={`s${index}`} className={styles.shards} aria-hidden="true">{shards.map((s, i) => <i key={i} style={{ backgroundImage: `url(${src})`, clipPath: `polygon(${s})`, "--x": `${fly[i][0]}%`, "--y": `${fly[i][1]}%`, "--r": `${fly[i][2]}deg` } as React.CSSProperties} />)}</div>
            : item.kind === "film"
              ? <button key={item.id} type="button" className={`${styles.item} ${styles.film} ${playing ? styles.playing : ""}`} onClick={playFilm} aria-label="왁뿌볼">
                <img src={`${dir}${item.id}-first.jpg`} alt="" draggable={false} />
                <i className={styles.shimmer} aria-hidden="true" />
                <video ref={film} src={`${dir}${item.id}-pop.mp4`} playsInline preload="auto" onEnded={() => { swap(); touch(); }} />
              </button>
            : item.kind === "ball"
              ? <button key={item.id} ref={el as React.RefObject<HTMLButtonElement>} type="button" className={`${styles.item} ${styles.ball}`} onClick={hit} aria-label="왁뿌볼">
                <img src={src} alt="" draggable={false} />
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <defs><linearGradient id="draft-leak" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#ff5fa2" /><stop offset=".3" stopColor="#ffb52e" /><stop offset=".55" stopColor="#2fd3a6" /><stop offset=".8" stopColor="#3d8bff" /><stop offset="1" stopColor="#9b5cff" /></linearGradient></defs>
                  {cracks.slice(0, hits).map((d, i) => <g key={i}><path d={d} pathLength={1} className={styles.glow} /><path d={d} pathLength={1} className={styles.edge} /><path d={d} pathLength={1} className={styles.crack} /></g>)}
                </svg>
              </button>
              : <img key={item.id} ref={el as React.RefObject<HTMLImageElement>} className={`${styles.item} ${styles.soft}`} src={src} alt="" draggable={false} onPointerDown={(e) => press(e, true)} onPointerMove={press} onPointerUp={release} onPointerCancel={release} />)}
          <div className={styles.shadow} aria-hidden="true" />
        </div>
        <p key={`n${index}${phase}`} className={`${styles.note} ${item.kind === "film" ? styles.whisper : ""} ${playing ? styles.hush : ""}`}>{(!broken && item.note) || " "}</p>
        {/* 세계관 페이지의 서랍 줄과 같은 모양. 불 켜진 칸이 왁뿌팝의 서랍이다. */}
        <button type="button" className={styles.drawers} onClick={() => { touch(); swap(); }} aria-label="다른 것 꺼내기"><i /><i className={styles.lit} /><i /></button>
        <p className={styles.hint}>눈을 떼면, 바뀌어 있어요.</p>
        <div className={styles.store}>
          <a href={game.appStoreUrl} target="_blank" rel="noopener noreferrer"><FaApple aria-hidden="true" />App Store</a>
          <a href={game.playStoreUrl} target="_blank" rel="noopener noreferrer"><FaGooglePlay aria-hidden="true" />Google Play</a>
        </div>
      </div>
      <div className={`${styles.night} ${dark ? styles.on : ""}`} aria-hidden="true" />
    </section>
  );
}
