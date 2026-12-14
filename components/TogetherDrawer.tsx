"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { TOGETHER_KEY, useTogetherOpen } from "./BottomDrawer";
import { DrawerStep } from "./MemoryDrawers";
import "./GachapopDrawer.css";
import "./TogetherDrawer.css";

/**
 * 숨은 맨 아래 칸(한국어). 쪽지 조각 여덟 개 가운데 넷을 차례로 놓는다.
 * 맞으면 조각이 한 장으로 붙고, 맨 아래 칸이 열리는 영상이 나온다. 틀리면 한마디만 하고 조각이 돌아간다.
 * 정답 문장은 여기에 적지 않고 해시로만 견준다. 한 번 연 기기는 기억해 두었다가 서랍 줄의 칸에 불을 켠다.
 */
const P = "/together-drawer/";
const PIECES = ["같이", "되도", "놀까", "어른", "가치", "돼도", "아이", "놀자"];
const ANSWER = "b5e8e5c46e9643207fd24ba7abf900d3d55bfb9b5441a5601609c21a0c329f5b";

async function matches(words: string[]) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(words.join(" ")));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("") === ANSWER;
}

export default function TogetherDrawer() {
  const [picked, setPicked] = useState<number[]>([]);
  // puzzle: 맞추는 중 · wrong: 틀림 · joined: 한 장으로 붙음 · playing: 영상 · done: 영상 끝 · opened: 전에 연 기기로 다시 옴
  const [now, setStage] = useState<"puzzle" | "wrong" | "joined" | "playing" | "done">("puzzle");
  const stage = useTogetherOpen() && now === "puzzle" ? "opened" : now;
  const film = useRef<HTMLVideoElement>(null);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const play = () => {
    const v = film.current;
    if (!v) return;
    v.currentTime = 0; v.muted = false; setStage("playing");
    v.play().catch(() => { v.muted = true; v.play().catch(() => setStage("done")); });
  };
  const pick = (i: number) => {
    if (stage !== "puzzle" || picked.includes(i) || picked.length >= 4) return;
    const next = [...picked, i];
    setPicked(next);
    if (next.length < 4) return;
    matches(next.map((n) => PIECES[n])).then((ok) => {
      if (ok) {
        try { localStorage.setItem(TOGETHER_KEY, "open"); } catch {}
        setStage("joined");
        timer.current = window.setTimeout(play, 2600);
      } else {
        setStage("wrong");
        timer.current = window.setTimeout(() => { setPicked([]); setStage("puzzle"); }, 1700);
      }
    });
  };
  const unpick = (slot: number) => { if (stage === "puzzle") setPicked(picked.filter((_, k) => k !== slot)); };
  const puzzle = stage === "puzzle" || stage === "wrong" || stage === "joined";

  return (
    <div className="gpd tgd">
      <section className={`gpd-m tgd-m ${stage}`} aria-label="맨 아래 칸">
        <div className="still" aria-hidden="true" />
        <video className="film" ref={film} src={`${P}film.mp4`} playsInline preload="auto" onEnded={() => setStage("done")} />
        <div className="shade" aria-hidden="true" />
        <div className="top"><DrawerStep current={8} /></div>
        {puzzle && (
          <div className="desk">
            <p className="ask">쪽지 조각을 차례로 놓아 보세요.</p>
            <div className="slots" role="group" aria-label="놓은 조각">
              {[0, 1, 2, 3].map((s) => (
                <button key={s} type="button" className={picked[s] === undefined ? "slot" : "slot full"} onClick={() => unpick(s)} disabled={picked[s] === undefined || stage !== "puzzle"} aria-label={picked[s] === undefined ? `${s + 1}번째 빈자리` : `${PIECES[picked[s]]} 빼기`}>
                  {picked[s] === undefined ? "" : PIECES[picked[s]]}
                </button>
              ))}
            </div>
            <p className="word" aria-live="polite">{stage === "wrong" ? "아직 아니야." : ""}</p>
            <div className="pieces" role="group" aria-label="쪽지 조각">
              {PIECES.map((w, i) => (
                <button key={w} type="button" className="piece" onClick={() => pick(i)} disabled={stage !== "puzzle" || picked.includes(i)}>{w}</button>
              ))}
            </div>
          </div>
        )}
        {(stage === "done" || stage === "opened") && (
          <div className="end">
            <p className="line">같이 놀자 팡!</p>
            <div className="go">
              <button type="button" onClick={play}>{stage === "opened" ? "열어 보기" : "다시 보기"}</button>
              <Link href="/about">세계관으로</Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
