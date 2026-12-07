// 홈 첫 화면 장면: 무대 요소에 캐릭터 그림을 놓고 매 프레임 움직인다.
// React 밖에서 DOM을 직접 다룬다. startScene()이 돌려주는 함수가 모든 것을 치운다.
import { slope, place, type Viewport } from "./terrain.ts";
import { QUIZ, CHEER, GREET, PRIZES, SITTERS, type Actor, type Cast } from "./cast.ts";

const url = (name: string) => "/home/" + name;
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const zOf = (d: number) => Math.round(100 + d * 300);

type View = "front" | "side" | "back" | "blink";
type Part = { el: HTMLImageElement; open: string; shut: string; lean: number; blinkAt: number; blinking: number; ph: number; shown: string };
type Live = Omit<Actor, "img"> & {
  el: HTMLDivElement; body: HTMLDivElement; img: HTMLImageElement; shadow: HTMLDivElement; bubble?: HTMLSpanElement;
  views: Record<View, string>; has: Partial<Record<View, boolean>>; parts: Part[]; ready: boolean;
  shown: View; sig: string; turn: number;                       // 지금 보이는 그림, 방향 전환 효과
  view: View; flip: number; walk: number; tilt: number; skew: number;   // 매 프레임 행동이 정하는 값
  hop: number; hopT: number; hopH: number; sq: number; sv: number;      // 폴짝, 말랑 스프링
  ph: number; v: number; vx: number; rot: number; wp: number; bowT: number; poke: number; hit: number;
  blinkAt: number; blinking: number; timer: number; dir: number; wi: number; st: string;
  pause: number; nextPause: number; said: number; prop: boolean;
};

/**
 * 장면을 시작한다. still이 참이면 움직이지 않고 모두 정면으로 제자리에 선 한 장면만 그린다.
 * 돌려주는 함수를 부르면 만든 요소, 타이머, 리스너를 모두 치운다.
 */
export function startScene(stage: HTMLElement, cast: Cast, opts: { still: boolean }): () => void {
  const view: Viewport = { W: 1, H: 1 };
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const later = (fn: () => void, ms: number) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id; };
  const made: Element[] = [];
  const add = <T extends Element>(el: T) => { stage.append(el); made.push(el); return el; };
  const div = (className: string) => Object.assign(document.createElement("div"), { className });
  let stopped = false, scrollY0 = opts.still ? 0 : window.scrollY;   // 멈춘 장면은 스크롤에도 움직이지 않는다

  // 하늘에 떠 있는 것들
  const floaters = cast.floaters.map(([name, x, y, s, vx], i) => {
    const el = div("floater" + (vx > 0.01 ? "" : " soft"));
    const img = new Image(); img.alt = ""; img.onload = () => { if (!stopped) { el.append(img); add(el); draw(); } }; img.src = url(name);
    return { el, x, y, s, vx, ph: i * 2.1 };
  });

  // 뽑기 캡슐과 뽑힌 친구(뽑기 기계 위치에 얹는다)
  const gset = div("gachaset");
  gset.innerHTML = '<i class="capsule"></i><img class="prize" alt="">';
  const prize = gset.querySelector("img") as HTMLImageElement;
  for (const p of PRIZES) new Image().src = url(p);

  const actors: Live[] = cast.actors.map((a, i) => {
    const base = a.img.replace(".webp", "");
    const views = { front: url(a.img), side: url(base + "-side.webp"), back: url(base + "-back.webp"), blink: url(base + "-blink.webp") };
    const shadow = div("shadow"), el = div("actor"), body = div("body");
    const img = new Image(); img.alt = "";
    body.append(img); el.append(body);
    let bubble: HTMLSpanElement | undefined;
    if (a.talk) { bubble = Object.assign(document.createElement("span"), { className: "bubble" }); el.append(bubble); }
    const parts: Part[] = a.role !== "duo" ? [] : SITTERS.map(([name, origin, lean], k) => {
      const p = new Image(); p.alt = ""; p.className = "part"; p.style.transformOrigin = origin;
      const open = url(`duo-${name}.webp`), shut = url(`duo-${name}-blink.webp`);
      p.src = open; new Image().src = shut; body.append(p);
      return { el: p, open, shut, lean, blinkAt: rand(1, 4), blinking: 0, ph: k * 2, shown: open };
    });
    const t: Live = {
      ...a, el, body, img, shadow, bubble, views, has: {}, parts, ready: false, shown: "front", sig: "", turn: 0,
      view: "front", flip: 1, walk: 0, tilt: 0, skew: 0, hop: 0, hopT: 0, hopH: 1, sq: 0, sv: 0, ph: i * 1.9,
      v: 0, vx: 0, rot: 0, wp: 0, bowT: 0, poke: 0, hit: 0, blinkAt: rand(1, 5), blinking: 0, timer: rand(0.5, 3),
      dir: 1, wi: 0, st: "", pause: 0, nextPause: rand(3, 5), said: 0, prop: a.role === "ball" || a.role === "squish",
    };
    // 정면 그림이 온 뒤에야 무대에 올린다. 못 받으면 그 캐릭터는 안 보인다(깨진 그림을 보이지 않는다).
    img.onload = () => {
      if (stopped || t.ready) return;
      t.ready = true; t.has.front = true; add(shadow); add(el); draw();
      for (const v of a.poses ?? []) {   // 나머지 모습은 그 뒤에 받는다. 아직 안 온 그림은 정면으로 대신한다.
        const pre = new Image(); pre.onload = () => { t.has[v] = true; }; pre.src = views[v];
      }
    };
    img.src = views.front;
    if (!a.fixed) {
      el.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") t.sv -= 0.5; });   // 올리면 말랑
      el.addEventListener("pointerdown", () => { t.sv -= 1.2; });                                    // 누르면 꾹
    }
    return t;
  });
  const by = (role: Actor["role"]) => actors.filter(a => a.role === role);
  const leader = by("leader")[0], trio = by("quiz"), duoActor = by("duo")[0], machine = by("machine")[0];
  const pudding = by("gacha")[0], ball = by("ball")[0], squishy = by("squish")[0];

  function jump(t: Live, power = 1) { if (t.hop) return; t.hop = 1; t.hopT = 0; t.hopH = power; }
  const sayTimers = new Map<Live, ReturnType<typeof setTimeout>>();
  function say(t: Live, text: string, ms: number) {
    const b = t.bubble; if (!b) return;
    b.textContent = text; b.classList.add("show");
    const old = sayTimers.get(t); if (old) { clearTimeout(old); timers.delete(old); }
    sayTimers.set(t, later(() => b.classList.remove("show"), ms));
  }
  function popcorn(t: Live) {
    for (let i = 0; i < 5; i++) {
      const c = document.createElement("i"); c.className = "corn";
      c.style.setProperty("--dx", rand(-260, 260) + "%"); c.style.setProperty("--dy", rand(-520, -220) + "%");
      c.style.animationDelay = i * 60 + "ms";
      t.el.append(c); later(() => c.remove(), 1400);
    }
  }

  // 여럿이 함께 하는 행동의 박자
  const quiz = { i: -1, ph: "rest" as "rest" | "ask" | "answer" | "cheer", timer: 1.5 };
  const duo = { react: 0, until: rand(4, 7) };
  const G = { st: "idle" as keyof typeof GNEXT, timer: 2.5, n: 0 };
  const GNEXT = { idle: ["crank", 1.3], crank: ["drop", 1], drop: ["open", 2.4], open: ["collect", 0.8], collect: ["idle", 0] } as const;
  function tickShared(dt: number) {
    if (trio.length === 3 && (quiz.timer -= dt) <= 0) {   // 문제 → 답 → 딩동댕 → 잠깐 쉼
      quiz.ph = ({ rest: "ask", ask: "answer", answer: "cheer", cheer: "rest" } as const)[quiz.ph];
      if (quiz.ph === "ask") quiz.i = (quiz.i + 1) % QUIZ.length;
      const [a, q, b, ans] = QUIZ[quiz.i];
      if (quiz.ph === "ask") { say(trio[a], q, 2200); quiz.timer = 2.7; }
      else if (quiz.ph === "answer") { say(trio[b], ans, 1700); quiz.timer = 2; }
      else if (quiz.ph === "cheer") { say(trio[a], CHEER[a], 1400); trio[b].sv -= 0.9; quiz.timer = 1.8; }
      else quiz.timer = rand(1.5, 2.5);
    }
    if (duo.react > 0) duo.react -= dt;
    else if (duoActor && (duo.until -= dt) <= 0) { duo.react = 2.2; duo.until = rand(5, 9); popcorn(duoActor); }   // 서로 기대고, 팝콘이 톡
    if (pudding && machine && (G.timer -= dt) <= 0) {   // 돌리기 → 캡슐 또르르 → 열림 → 수집
      const [st, dur] = GNEXT[G.st]; G.st = st; G.timer = dur || rand(2.5, 4);
      gset.className = "gachaset " + st;
      if (st === "crank") prize.src = url(PRIZES[G.n++ % PRIZES.length]);
      if (st === "open") pudding.sv -= 1;
    }
  }

  const ROLES: Record<Actor["role"], (t: Live, dt: number, time: number) => void> = {
    squish() {},
    quiz(t, dt, time) {
      if (quiz.ph === "rest" || quiz.i < 0) return;
      const [a, , b] = QUIZ[quiz.i], me = trio.indexOf(t), speaker = quiz.ph === "answer" ? b : a;
      const look = me === a ? b : me === b ? a : speaker;
      t.view = "side"; t.flip = trio[look].x > t.x ? 1 : -1;
      if (me === speaker) t.tilt = t.flip * (2 + Math.sin(time * 5) * 2.5);   // 말하는 쪽이 살짝 끄덕
    },
    leader(t, dt) {
      let target = 0.032;
      if (t.pause > 0) {   // 멈춰 서서 정면을 보고 인사
        target = 0; t.pause -= dt;
        if (!t.said && t.v < 0.004) { t.said = 1; t.bowT = 1; say(t, GREET[t.wi++ % GREET.length], 1900); }
        if (t.pause <= 0) t.nextPause = rand(5, 8);
      } else if ((t.nextPause -= dt) <= 0 && t.x > 0.12 && t.x < 0.86) { t.pause = 3; t.said = 0; }
      t.v += (target - t.v) * Math.min(1, dt * 4); t.x += t.v * dt;
      if (t.v >= 0.004) { t.view = "side"; t.walk = t.v / 0.032; }
      if (t.x > 1.15) t.x = -0.3;
    },
    follower(t, dt) {
      if (!leader) return;
      const target = leader.x - (t.gap ?? 0.1); let v;
      if (target < t.x - 0.5) { v = 0.034; if (t.x > 1.12) { t.x = target; v = 0; } }   // 대장이 화면 밖으로 나가면 끝까지 걸어 나감
      else v = clamp((target - t.x) * 2.2, 0, 0.045);
      t.v += (v - t.v) * Math.min(1, dt * 5); t.x += t.v * dt;
      if (t.v > 0.004) { t.view = "side"; t.walk = Math.min(1, t.v / 0.032); }
    },
    machine(t, dt, time) { if (G.st === "crank") t.tilt = Math.sin(time * 22) * 2; },
    gacha(t, dt, time) {
      t.skew = Math.sin(time * 2.4) * 1.5;
      if (G.st === "crank" || G.st === "drop") { t.view = "side"; t.flip = -1; if (G.st === "crank") t.tilt = -4 + Math.sin(time * 9) * 1.5; }
    },
    leaper(t, dt) {
      const [lo, hi] = t.range ?? [0, 1];
      if (!t.hop && (t.timer -= dt) <= 0) { jump(t, 1.2); t.timer = rand(3.5, 6); if (t.x <= lo) t.dir = 1; if (t.x >= hi) t.dir = -1; }
      if (t.hop) t.x = clamp(t.x + t.dir * 0.06 * dt, lo, hi);
    },
    explorer(t, dt) {
      const b = ball; if (!b) return;
      const [lo, hi] = t.range ?? [0, 1];
      if (t.st === "tap") {   // 몸을 기울여 톡
        const p = 1 - t.timer / 0.7;
        t.view = "side"; t.flip = t.dir; t.tilt = t.dir * Math.sin(p * Math.PI) * 10;
        if (!t.hit && p > 0.5) { t.hit = 1; b.vx = t.dir * rand(0.13, 0.19); b.sv -= 0.8; }
        if ((t.timer -= dt) <= 0) { t.st = "watch"; t.timer = rand(1.4, 2.4); }
      } else if (t.st === "watch") {   // 굴러가는 걸 지켜봄
        t.view = "side"; t.flip = t.dir;
        if ((t.timer -= dt) <= 0 && Math.abs(b.vx) < 0.01) t.st = "";
      } else {
        t.dir = b.x < (lo + hi) / 2 ? 1 : -1;
        const dx = b.x - t.dir * 0.06 - t.x;
        if (Math.abs(dx) < 0.004) { t.st = "tap"; t.timer = 0.7; t.hit = 0; t.v = 0; }
        else { t.v += (0.036 - t.v) * Math.min(1, dt * 4); t.x += Math.sign(dx) * Math.min(Math.abs(dx), t.v * dt); t.view = "side"; t.flip = Math.sign(dx); t.walk = t.v / 0.036; }
      }
    },
    ball(t, dt) {
      const [lo, hi] = t.range ?? [0, 1];
      const atEdge = t.x <= lo || t.x >= hi;
      if (!atEdge || t.vx) t.vx += slope(t.x, t.d, view) * 0.22 * dt;   // 내리막 쪽으로 조금씩 빨라짐
      if (Math.abs(t.vx) < 0.002) { t.vx = 0; return; }
      const dx = t.vx * dt; t.x += dx;
      if (t.x < lo || t.x > hi) { t.x = clamp(t.x, lo, hi); t.vx = Math.abs(t.vx) > 0.03 ? t.vx * -0.4 : 0; }
      t.rot += dx * view.W / (place(t.x, t.d, t.s, view).size * 0.5) * 57.3;
      t.vx *= Math.exp(-0.9 * dt);
    },
    poker(t, dt) {
      if (t.poke > 0) {
        const p = 1 - t.poke / 0.8; t.tilt = Math.sin(p * Math.PI) * 13; t.poke -= dt;
        if (!t.hit && p > 0.5) { t.hit = 1; if (squishy) squishy.sv -= 1.3; }
      } else if ((t.timer -= dt) <= 0) { t.poke = 0.8; t.hit = 0; t.timer = rand(3, 5.5); }
    },
    duo(t, dt, time) {
      const lean = duo.react > 0 ? Math.sin((1 - duo.react / 2.2) * Math.PI) : 0;   // 서로에게 스르륵 기댔다가 돌아옴
      for (const p of t.parts) {
        p.el.style.transform = `rotate(${p.lean * (lean * 6 + Math.sin(time * 0.9 + p.ph) * 0.8)}deg)`;
        p.blinkAt -= dt; p.blinking -= dt;
        if (p.blinkAt <= 0) { p.blinking = 0.14; p.blinkAt = rand(2, 6); }
        const src = p.blinking > 0 ? p.shut : p.open;
        if (p.shown !== src) { p.shown = src; p.el.src = src; }
      }
    },
    sway(t, dt, time) { t.tilt = Math.sin(time * 1.6 + t.ph * 0.2) * 6; },
  };

  // 한 프레임. animate가 거짓이면 행동은 건너뛰고 지금 상태만 그린다.
  function frame(dt: number, time: number, animate: boolean) {
    if (animate) tickShared(dt);
    const unit = Math.min(view.W, view.H) * (view.W < 640 ? 1.1 : 1);
    for (const f of floaters) {
      if (animate) { f.x += f.vx * dt; if (f.x > 1.1) f.x = -0.1; }
      const size = f.s * unit;
      f.el.style.width = size + "px";
      f.el.style.transform = `translate(${f.x * view.W + Math.sin(time * 0.4 + f.ph) * 16 - size / 2}px, ${f.y * view.H + Math.cos(time * 0.55 + f.ph) * 20 - scrollY0 * 0.25 - size / 2}px) rotate(${Math.sin(time * 0.3 + f.ph) * (f.vx > 0.01 ? 5 : 12)}deg)`;
    }
    if (machine?.ready) {
      if (!gset.isConnected) add(gset);
      const p = place(machine.x, machine.d, machine.s, view), top = p.gy - scrollY0 * (0.05 + machine.d * 0.1) - p.size;
      gset.style.cssText = `width:${p.size}px;height:${p.size}px;z-index:${zOf(machine.d) + 1};transform:translate(${p.gx - p.size / 2}px, ${top}px)`;
    }

    for (const t of actors) {
      t.view = "front"; t.flip = 1; t.walk = 0; t.tilt = 0; t.skew = 0;
      if (animate) ROLES[t.role](t, dt, time);
      if (!t.ready) continue;
      // 걸음: 걷는 속도만큼만 살짝 흔들림
      t.wp += dt * 9 * t.walk;
      const waddle = Math.sin(t.wp) * 2.2 * t.walk * (t.has.side ? 1 : 0.4), step = Math.abs(Math.sin(t.wp)) * 0.02 * t.walk;
      let lift = 0;
      if (t.hop) {
        t.hopT += dt;
        const p = t.hopT / 0.6;
        if (p >= 1) { t.hop = 0; t.sv -= 0.6 * t.hopH; } else lift = Math.sin(p * Math.PI) * 0.3 * t.hopH;
      }
      t.sv += -t.sq * 90 * dt; t.sv *= Math.pow(0.0008, dt); t.sq += t.sv * dt * 12;
      if (t.bowT > 0) t.bowT -= dt;
      const bow = t.bowT > 0 ? Math.sin(t.bowT * Math.PI) * 0.07 : 0;   // 꾸벅
      // 방향을 바꿀 때: 갑자기 바뀌지 않게 살짝 좁아졌다 펴짐
      const sig = t.view + t.flip;
      if (sig !== t.sig) { if (t.sig) t.turn = 1; t.sig = sig; }
      if (t.turn > 0) t.turn = Math.max(0, t.turn - dt / 0.25);
      // 눈 깜빡임(정면일 때만)
      t.blinkAt -= dt; t.blinking -= dt;
      if (animate && t.blinkAt <= 0) { t.blinking = 0.14; t.blinkAt = Math.random() < 0.2 ? 0.35 : rand(2, 6); }
      const want = t.view as View;   // 행동 함수가 바꿨을 수 있다
      let shown: View = t.has[want] ? want : "front";
      if (shown === "front" && t.blinking > 0 && t.has.blink) shown = "blink";
      if (shown !== t.shown) { t.shown = shown; t.img.src = t.views[shown]; }

      const { size, gx, gy: ground } = place(t.x, t.d, t.s, view), gy = ground - scrollY0 * (0.05 + t.d * 0.1);
      const lean = Math.atan(slope(t.x, t.d, view)) * 57.3;
      const breathe = t.prop || t.fixed || !animate ? 0 : Math.sin(time * 1.3 + t.ph) * 0.015;
      const stretch = lift * 0.18;
      const sx = (1 + t.sq * 0.2 - stretch * 0.6 - breathe + bow * 0.4) * (1 - 0.3 * t.turn), sy = 1 - t.sq * 0.2 + stretch + breathe - bow;
      t.el.style.width = size + "px";
      t.el.style.zIndex = String(zOf(t.d));
      t.el.style.filter = t.d < 0.1 ? "blur(1px)" : "";
      t.el.style.transform = `translate(${gx - size / 2}px, ${gy - (lift + step - 0.012) * size - size}px)`;   // 발이 땅에 살짝 묻히게
      t.body.style.transform = t.role === "duo" ? "" : `rotate(${waddle + t.tilt + (t.fixed ? 0 : lean * 0.7)}deg) skewX(${t.skew}deg) scale(${sx * (shown === "side" ? t.flip : 1)}, ${sy})`;
      if (t.prop) t.img.style.transform = `rotate(${t.rot}deg)`;
      const sw = size * (t.fixed ? 0.86 : 0.6) * (1 - lift * 0.9), sh = size * 0.11 * (1 - lift * 0.9);
      t.shadow.style.cssText = `width:${sw}px;height:${sh}px;z-index:${zOf(t.d) - 1};opacity:${1 - lift * 1.6};transform:translate(${gx - sw / 2}px, ${gy - sh * 0.5}px) rotate(${lean}deg)`;
    }
  }

  // 돌리기: 무대가 화면에 보이고 탭이 켜져 있을 때만 계산한다.
  let raf = 0, last = 0, onScreen = true;
  const draw = () => frame(0, opts.still ? 0 : performance.now() / 1000, false);
  function loop(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    frame(dt, now / 1000, true);
    raf = requestAnimationFrame(loop);
  }
  function sync() {
    const run = !opts.still && onScreen && !document.hidden && !stopped;
    if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  }
  const resized = new ResizeObserver(() => { view.W = stage.clientWidth || 1; view.H = stage.clientHeight || 1; draw(); });
  resized.observe(stage);
  const seen = new IntersectionObserver(entries => { onScreen = entries[entries.length - 1].isIntersecting; sync(); });
  seen.observe(stage);
  const onScroll = () => { if (!opts.still) scrollY0 = window.scrollY; };
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", sync);
  view.W = stage.clientWidth || 1; view.H = stage.clientHeight || 1;
  sync();

  return () => {
    stopped = true; sync();
    resized.disconnect(); seen.disconnect();
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("visibilitychange", sync);
    for (const id of timers) clearTimeout(id);
    timers.clear();
    for (const el of made) el.remove();
  };
}
