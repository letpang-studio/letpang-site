# 메인 페이지 개편 구현 계획

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 홈(`/`, `/en`, `/ja`)의 첫 화면을 캐릭터들이 말랑 언덕 위에서 움직이는 장면으로 바꾸고, 그 아래에 왁뿌팝 구역과 작은 "다시, 우리" 칸을 넣는다.

**Architecture:** 시안(`../prototypes/home-hero/src.html`)의 스크립트를 세 조각으로 옮긴다: 언덕 높이 계산(순수 함수), 등장인물 데이터, 그리고 DOM에 그림을 놓고 매 프레임 움직이는 엔진. 엔진은 클라이언트 컴포넌트 하나가 `useEffect`에서 켜고 끈다. 제목·버튼·링크는 서버 컴포넌트가 그려서 원본 HTML에 남는다.

**Tech Stack:** Next.js 16.1.1(App Router), React 19, TypeScript, CSS Modules. 새 라이브러리 없음. 테스트는 Node 내장 `node --test`(Node 22.18 이상, TypeScript를 그대로 실행).

**Spec:** `docs/superpowers/specs/2026-12-08-home-hero-redesign-design.md` (이하 "설계서"). 동작의 정확한 수치는 시안 `../prototypes/home-hero/src.html`의 `ACTORS`, `ROLES`, `tickShared`, `frame`이 기준이고, 다르면 설계서가 우선이다.

## Global Constraints

- 작업은 `home-hero-redesign` 브랜치에서 한다. **`main`에 합치거나 푸시하지 않는다**(main 푸시는 곧 실서비스 배포다). 합치기와 푸시는 사용자가 따로 지시한다.
- `package.json`의 dependencies / devDependencies에 아무것도 추가하지 않는다.
- 스토어 주소는 `lib/site.ts`의 `SITE.games.*`에서만 가져온다. 언어별 변형은 기존 규칙을 따른다: en은 App Store 주소의 `/kr/`를 `/us/`로, ja는 `/jp/`로 바꾸고 Play 주소에 `&hl=ja`를 붙인다.
- `/games/...`, `/go/...`, `/about` 등 기존 주소와 그 내용은 이 계획에 적힌 것 외에는 바꾸지 않는다.
- 글자는 검정(`#111`) 한 색. 장면에는 "장난감 책상" 배경을 넣지 않는다.
- 등장인물 수를 시안 8보다 늘리지 않는다.
- 통통 뛰는 동작은 개구리 하나뿐이다. 걸을 때 흔들림은 ±2.2도 이내.
- 퀴즈 문구와 트래블 인사말은 세 언어 모두 같은 문자열을 쓴다.
- 장면 DOM 전체에 `aria-hidden="true"`.
- 모든 작업 끝에 `npm run lint`와 `npm run build`가 통과해야 한다.

## Review Focus

설계서에는 있지만 자동 테스트가 잡지 못하는, 실제 방문자에게 가장 문제 될 다섯 가지. 각 항목의 확인 단계는 해당 작업에 넣었다.

1. **창 크기를 바꾸거나 휴대폰을 돌릴 때**: 캐릭터가 새 크기의 언덕에 다시 맞게 서야 하고, 761 경계를 넘으면 넓은/좁은 배치가 바뀌어야 한다. (작업 4)
2. **그림이 늦게 오거나 실패할 때**: 깨진 그림 아이콘이나 빈 네모 없이, 그 캐릭터만 안 보여야 한다. (작업 3)
3. **컴포넌트가 두 번 마운트될 때**(개발 모드의 Strict Mode, 언어 전환 후 뒤로 가기): 캐릭터가 두 벌 생기거나 타이머가 남으면 안 된다. (작업 3)
4. **가로로 눕힌 휴대폰처럼 높이가 낮은 화면(예: 812×375)**: 제목과 캐릭터가 겹쳐 읽을 수 없게 되면 안 된다. (작업 4)
5. **터치 기기**: 마우스 올림이 없어도 누르면 눌리는 반응이 있어야 하고, 캐릭터를 누르다가 페이지 스크롤이 막히면 안 된다. (작업 4)

---

## File Structure

| 파일 | 역할 |
|---|---|
| `design/home-hero/img/*.png`, `design/home-hero/build.py` | 원본 그림과 WebP를 만드는 스크립트(시안에서 옮김) |
| `public/home/*.webp` | 스크립트가 만든 그림(커밋함) |
| `lib/home-scene/terrain.ts` | 언덕 능선 표와 땅 높이·기울기 계산. DOM을 모르는 순수 함수 |
| `lib/home-scene/terrain.test.ts` | 위 함수의 테스트 |
| `lib/home-scene/cast.ts` | 등장인물, 퀴즈, 인사말, 뽑기 상품, 하늘 장식 데이터(넓은 화면용·좁은 화면용) |
| `lib/home-scene/engine.ts` | 무대 요소에 그림을 놓고 매 프레임 움직이는 엔진. `startScene()` 하나를 내보냄 |
| `components/HomeScene.tsx` | 클라이언트 컴포넌트. 엔진을 켜고 끔 |
| `components/HomeHero.tsx`, `HomeHero.module.css` | 첫 화면 구역(배경, 제목, 부제, 장면) |
| `components/WakppopSpotlight.tsx`, `WakppopSpotlight.module.css` | 왁뿌팝 구역 |
| `components/DasiUriCard.tsx` | "다시, 우리" 작은 칸 |
| `lib/home-copy.ts` | 위 세 컴포넌트의 언어별 문구 |
| `app/page.tsx`, `app/en/page.tsx`, `app/ja/page.tsx` | 홈 구성 교체 |
| `app/about/page.tsx`, `app/en/about/page.tsx`, `app/ja/about/page.tsx` | 홈에서 빠진 내용 받기 |

---

### Task 1: 그림 파일 준비

**Files:**
- Create: `design/home-hero/build.py`, `design/home-hero/img/*.png`(시안에서 복사), `public/home/*.webp`
- Source: `../prototypes/home-hero/build.py`, `../prototypes/home-hero/img/`

**Interfaces:**
- Produces: `public/home/<이름>.webp`. 이름은 시안 `assets/` 폴더와 같다(예: `hangul.webp`, `hangul-blink.webp`, `hangul-side.webp`, `hangul-back.webp`, `sofa-duo.webp`, `duo-popo.webp`, `duo-popo-blink.webp`, `duo-coni.webp`, `duo-coni-blink.webp`, `gacha-machine.webp`, `bg-hills.webp`, 그리고 `squishy-studio-20261025--lemon-duck.webp` 같은 조연). 모든 캐릭터 그림은 정사각 캔버스이고 **발이 캔버스 맨 아래 줄**에 닿아 있다.

- [ ] **Step 1: 원본과 스크립트 복사**

`../prototypes/home-hero/img/`에서 `hanja-raw.png`, `hanja-cut.png`, `*.webp`, `bg-desk.png`를 뺀 PNG 전부를 `design/home-hero/img/`로 복사한다. `build.py`를 `design/home-hero/build.py`로 복사한다.

- [ ] **Step 2: 스크립트를 사이트용으로 고침**

`build.py`에서 다음만 바꾼다.
- `src.html`을 읽어 이름 목록을 뽑는 부분을 없애고, 만들 이름 목록을 스크립트 안에 상수 `STEMS`로 적는다(시안 `src.html`이 쓰는 이름 전부에서 `bg-desk`를 뺀 것).
- HTML을 쓰는 부분(`index.html`, `preview.html`, 내장용 인코딩)을 없앤다.
- 출력 폴더를 `public/home/`으로, 장난감 폴더를 `public/toys/wakppop/`으로 맞춘다(스크립트 위치 기준 상대 경로).
- 크기 규칙은 그대로: 주요 캐릭터 720(품질 90), 조연 480(90), `duo` 포함 이름 1000(88), 배경 1920(82).
- `trimmed()`의 "알파 128 초과 픽셀 기준으로 자르기"와 `duo()`의 윤곽 좌표는 **그대로 둔다**.

- [ ] **Step 3: 실행**

Run: `python3 design/home-hero/build.py`
Expected: 마지막 줄이 `53 images; missing: none`(시안 빌드의 54개에서 `bg-desk` 제외)이고 `ls public/home | wc -l`도 53. 시안의 `assets/` 폴더에는 예전 빌드의 남은 파일이 섞여 있으니 개수 기준으로 삼지 않는다.

- [ ] **Step 4: 발이 바닥에 닿는지 검사**

Run:
```bash
python3 - <<'EOF'
from PIL import Image; import glob
bad = []
for f in sorted(glob.glob('public/home/*.webp')):
    if 'bg-' in f or '/duo-' in f: continue
    a = Image.open(f).convert('RGBA').getchannel('A')
    row = a.crop((0, a.height - 3, a.width, a.height)).point(lambda v: 255 if v > 128 else 0)
    if not row.getbbox(): bad.append(f)
print('floating:', bad or 'none')
EOF
```
Expected: `floating: none`

- [ ] **Step 5: 용량 확인**

Run: `du -sh public/home`
Expected: 4MB 이하. 넘으면 주요 캐릭터 품질을 90에서 86으로 낮춰 다시 만든다.

- [ ] **Step 6: Commit**

```bash
git checkout -b home-hero-redesign
git add design/home-hero public/home docs/superpowers
git commit -m "Add home hero character assets and build script"
```

---

### Task 2: 언덕 높이 계산

**Files:**
- Create: `lib/home-scene/terrain.ts`, `lib/home-scene/terrain.test.ts`
- Modify: `package.json`(scripts에 `"test": "node --test lib/"` 추가), `tsconfig.json`(`compilerOptions.allowImportingTsExtensions: true`)

**Interfaces:**
- Produces:
  ```ts
  export type Viewport = { W: number; H: number };          // 무대의 픽셀 크기
  export function groundY(x: number, d: number, v: Viewport): number;   // x: 가로 0~1, d: 깊이 0~1 → 발이 닿는 화면 y(픽셀)
  export function slope(x: number, d: number, v: Viewport): number;     // 오른쪽으로 내리막이면 양수 (dy/dx)
  export function place(x: number, d: number, s: number, v: Viewport): { size: number; gx: number; gy: number };
  ```
  `place`의 `size`는 `s * unit * (0.38 + 0.67 * d)`이고 `unit = Math.min(W, H) * (W < 640 ? 1.1 : 1)`. 스크롤에 따른 어긋남은 여기 넣지 않는다(엔진이 더한다).

- [ ] **Step 1: 실패하는 테스트 작성**

`lib/home-scene/terrain.test.ts`:
```ts
import test from "node:test";
import assert from "node:assert/strict";
import { groundY, slope, place } from "./terrain.ts";

const base = { W: 1280, H: 720 };   // 배경 그림과 같은 크기: 배율 1
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.5, `${a} ≉ ${b}`);

test("앞 언덕: 능선 바로 아래에서 화면 아래까지", () => {
  near(groundY(0.5, 0.3, base), 485 + 12);
  near(groundY(0.5, 1, base), 690);
});
test("초록 언덕과 먼 언덕은 각자의 능선 안쪽", () => {
  near(groundY(0.5, 0.12, base), 384 + 16);
  near(groundY(0.5, 0, base), 380 + 14);
});
test("깊이가 커질수록 아래로 내려온다", () => {
  let prev = -Infinity;
  for (let d = 0; d <= 1.0001; d += 0.05) { const y = groundY(0.37, d, base); assert.ok(y >= prev, `d=${d}`); prev = y; }
});
test("배경은 화면을 채우고 아래에 맞춘다", () => {
  near(groundY(0.5, 1, { W: 1440, H: 860 }), 860 - 30 * (860 / 720));
});
test("기울기 부호: 오른쪽 내리막이 양수", () => {
  assert.ok(slope(0.3, 0.3, base) > 0);
  assert.ok(slope(0.6, 0.3, base) < 0);
});
test("그림 밖 가로 위치에서도 숫자를 돌려준다", () => {
  for (const x of [-0.4, 1.3]) assert.ok(Number.isFinite(groundY(x, 0.4, { W: 375, H: 700 })));
});
test("place: 깊이에 따라 커진다", () => {
  assert.equal(place(0.5, 1, 0.2, base).size, 0.2 * 720 * 1.05);
  assert.ok(place(0.5, 0, 0.2, base).size < place(0.5, 1, 0.2, base).size);
});
```

- [ ] **Step 2: 실패 확인**

Run: `npm test`
Expected: FAIL (`Cannot find module ... terrain.ts`)

- [ ] **Step 3: `lib/home-scene/terrain.ts` 구현**

시안 `src.html`의 `RIDGE`, `ridge()`, `groundY()`의 언덕 부분, `slope`, `place()`를 옮긴다. 책상 배경 분기는 없앤다. `W`, `H`, `scrollY0` 같은 바깥 변수 대신 `Viewport` 인자를 쓴다.

- [ ] **Step 4: 통과 확인**

Run: `npm test`
Expected: 7개 모두 PASS

- [ ] **Step 5: Commit**

```bash
git add lib/home-scene/terrain.ts lib/home-scene/terrain.test.ts package.json tsconfig.json
git commit -m "Add hill terrain math for the home scene"
```

---

### Task 3: 장면 엔진과 첫 화면 (넓은 화면, 한국어 홈)

**Files:**
- Create: `lib/home-scene/cast.ts`, `lib/home-scene/engine.ts`, `components/HomeScene.tsx`, `components/HomeHero.tsx`, `components/HomeHero.module.css`, `lib/home-copy.ts`
- Modify: `app/page.tsx`(기존 `<section className="studio-hero">…</section>`을 `<HomeHero locale="ko" />`로 교체. 나머지 구역은 이 작업에서 건드리지 않는다)

**Interfaces:**
- Consumes: Task 2의 `groundY`, `slope`, `place`, `Viewport`. Task 1의 `/home/<이름>.webp`.
- Produces:
  ```ts
  // lib/home-scene/cast.ts
  export type Actor = { img: string; x: number; d: number; s: number; role: Role; talk?: 1; fixed?: 1; gap?: number; range?: [number, number] };
  export type Role = "quiz" | "leader" | "follower" | "machine" | "gacha" | "explorer" | "ball" | "poker" | "squish" | "duo" | "sway" | "leaper";
  export type Cast = { actors: Actor[]; floaters: [img: string, x: number, y: number, s: number, vx: number][] };
  export const WIDE: Cast;      // 시안 8의 ACTORS, FLOATERS 그대로
  export const QUIZ, CHEER, GREET, PRIZES, SITTERS;   // 시안 값 그대로
  // lib/home-scene/engine.ts
  export function startScene(stage: HTMLElement, cast: Cast, opts: { still: boolean }): () => void;   // 돌려주는 함수가 정리(요소 제거, rAF·타이머·리스너 해제)
  // lib/home-copy.ts
  export type Locale = "ko" | "en" | "ja";
  export const homeCopy: Record<Locale, { title: [string, string]; sub: string; /* Task 5에서 추가 */ }>;
  // components/HomeHero.tsx (서버 컴포넌트)
  export default function HomeHero({ locale }: { locale: Locale }): JSX.Element;
  ```
- 문구: ko 제목 `["일상에 작은", "즐거움 한 스푼."]`, 부제 `"렛팡 스튜디오가 만들어요"`. en 제목 `["A little more", "joy in your day."]`, 부제 `"Made by Letpang Studio"`. ja 제목 `["毎日に、", "小さな楽しみを。"]`, 부제 `"レットパンスタジオがつくっています"`.

- [ ] **Step 1: `cast.ts` 작성**

시안의 `ACTORS`, `FLOATERS`, `QUIZ`, `CHEER`, `GREET`, `PRIZES`, `SITTERS` 값을 그대로 옮긴다. 그림 이름은 `.webp` 파일명 그대로 두고, 엔진이 `/home/`(주요 캐릭터)인지 확인해 주소를 만든다. 조연(`squishy-studio-…`, `ball-real-…`, `wakppu-…`)도 Task 1에서 `public/home/`에 만들어졌으므로 모두 `/home/` 아래다.

- [ ] **Step 2: `engine.ts` 작성**

시안 `<script>`의 다음을 옮긴다: 요소 만들기(`floaters`, `gset`, `actors`), `jump`, `say`, `popcorn`, `tickShared`, `ROLES` 전부, `frame`. 바꾸는 점:
- 전역 대신 `startScene` 안의 지역 변수로 둔다. 시안의 `DATA[이름]`은 `"/home/" + 이름`으로 바꾼다.
- 그림 준비: 각 캐릭터의 정면 그림이 `load`된 뒤에 그 캐릭터 요소를 `stage`에 붙인다. `error`면 붙이지 않고 그 캐릭터를 `actors`에서 뺀다. 옆·뒤·눈 감은 그림은 정면이 뜬 뒤 `new Image().src`로 미리 받는다. 어떤 그림이 아직 안 왔으면 정면으로 대신한다(시안의 `t.views[t.view] ? t.view : 'front'`와 같은 규칙).
- `W`, `H`는 `ResizeObserver`로 `stage`의 크기를 따라간다.
- `opts.still`이 참이면 `frame`을 한 번만 돌린다(모두 정면, 제자리).
- `IntersectionObserver`로 `stage`가 화면에 없거나 `document.hidden`이면 rAF를 멈추고, 돌아오면 `last`를 지금으로 맞춘 뒤 다시 돈다.
- 정리 함수는 `stage`에 붙인 요소 전부 제거, rAF 취소, `setTimeout` 전부 취소, 옵저버·리스너 해제.
- 책상 배경 분기와 "배경 바꾸기" 버튼은 옮기지 않는다.

- [ ] **Step 3: `HomeScene.tsx`, `HomeHero.tsx`, CSS 작성**

`HomeScene`은 `"use client"`. `<div ref aria-hidden="true" className={styles.stage} />` 하나를 그리고 `useEffect`에서 `startScene(el, WIDE, { still: matchMedia("(prefers-reduced-motion: reduce)").matches })`를 부르고 그 반환값을 정리 함수로 돌려준다.

`HomeHero`는 서버 컴포넌트: `<section>` 안에 배경 `<Image src="/home/bg-hills.webp" fill priority sizes="100vw" alt="">`, `<HomeScene />`, 그리고 `<h1 id="hero-heading">`(두 줄)과 부제 `<p>`. 

CSS는 시안 `<style>`의 `.hero`, `.bg`, `.stage`, `.actor`, `.body`, `.part`, `.shadow`, `.floater`, `.bubble`, `.corn`, `.gachaset`, `.capsule`, `.prize`, `.copy`와 키프레임을 옮긴다. 엔진이 만드는 요소의 클래스는 CSS Modules가 이름을 바꾸므로, 그 규칙들은 `.stage :global(.actor)`처럼 `:global`로 감싼다. 첫 화면은 사이트의 좌우 여백을 벗어나 화면 폭 전체를 쓴다(`width: 100vw; margin-left: calc(50% - 50vw)`), 높이는 `100svh`, 최소 560px. 머리글이 장면 위에서 읽히지 않으면 머리글이 아니라 `HomeHero.module.css`에서 첫 화면 위쪽 여백으로 해결한다.

- [ ] **Step 4: 빌드와 린트**

Run: `npm run lint && npm run build`
Expected: 오류 없음.

- [ ] **Step 5: 브라우저 확인 (1440×860)**

Run: `npm run dev` 후 `http://localhost:3000/`
Expected, 30초 안에 모두 관찰:
- 한자팝·한글팝·일어팝(왼쪽부터)이 퀴즈를 낸다. 말풍선에 "山 ?" → "산!" → "正解!"가 차례로 뜬다.
- 트래블이 캐리어를 끌고 능선을 따라 지나가다 멈춰 "안녕하세요!"라고 한다. 오리·펭귄·토끼가 옆모습으로 따라간다.
- 푸딩 옆 뽑기 기계에서 캡슐이 나와 열리고 친구가 나온다.
- 포포와 코니가 서로 기대고, **소파는 움직이지 않는다**.
- 고양이가 공을 치면 공이 비탈을 굴러간다. 시바가 말랑이를 누른다.
- 모든 캐릭터의 발이 그림자 위에 닿아 있다(떠 보이는 캐릭터 없음).
- 콘솔에 오류가 없다.

- [ ] **Step 6: 그림 실패와 두 번 마운트 확인 (Review Focus 2, 3)**

- 개발자 도구의 Network에서 `hangul.webp` 요청을 차단하고 새로 고침 → 한글팝만 안 보이고 깨진 그림 아이콘이 없다. 콘솔에 잡히지 않은 예외가 없다.
- 개발 모드(Strict Mode로 두 번 마운트됨)에서 콘솔에 `document.querySelectorAll('.actor').length` → 등장인물 수와 같다(두 배가 아님). `/about`으로 갔다가 뒤로 와도 같다.

- [ ] **Step 7: Commit**

```bash
git add lib/home-scene components/HomeScene.tsx components/HomeHero.tsx components/HomeHero.module.css lib/home-copy.ts app/page.tsx
git commit -m "Replace the Korean home hero with the animated hill scene"
```

---

### Task 4: 좁은 화면, 움직임 줄이기, 터치

**Files:**
- Modify: `lib/home-scene/cast.ts`(`NARROW` 추가), `components/HomeScene.tsx`, `components/HomeHero.module.css`

**Interfaces:**
- Consumes: `startScene`, `Cast`, `WIDE`.
- Produces: `export const NARROW: Cast` — 퀴즈 삼총사, 소파(`duo`), 푸딩과 뽑기 기계, 트래블과 조연 3종만. 하늘 장식은 왁뿌볼 1개와 구름만. 좌표는 구현자가 정한다.

- [ ] **Step 1: `NARROW` 작성과 전환**

`HomeScene`은 무대 폭이 760 이하면 `NARROW`, 아니면 `WIDE`로 `startScene`을 부른다. 폭이 경계를 넘나들면 정리 후 다시 시작한다(`matchMedia("(max-width: 760px)")`의 `change`).

- [ ] **Step 2: 375×812에서 좌표 맞추기**

Expected:
- 삼총사 셋의 몸통이 서로 겹치지 않는다(모자 끝이 스치는 정도는 허용).
- 소파, 푸딩+기계가 삼총사와 겹치지 않는다(다른 줄에 두어도 된다).
- 제목 두 줄과 부제가 어떤 캐릭터에도 가려지지 않는다.
- 모든 발이 땅에 닿아 있다.

- [ ] **Step 3: 낮은 화면과 크기 변경 (Review Focus 1, 4)**

- 812×375(가로로 눕힌 휴대폰): 첫 화면 최소 높이 560px이 적용되어 제목과 캐릭터가 겹치지 않는다.
- 1440 → 700 → 1440으로 창 폭을 바꾼다: 배치가 좁은 것으로 바뀌었다가 돌아오고, 캐릭터가 언덕에 다시 맞게 선다. `.actor` 개수가 누적되지 않는다.

- [ ] **Step 4: 움직임 줄이기와 터치 (Review Focus 5)**

- 개발자 도구에서 `prefers-reduced-motion: reduce`를 켜고 새로 고침 → 모두 정면으로 제자리에 멈춰 있고 말풍선이 뜨지 않는다.
- 터치 에뮬레이션(375×812)에서 캐릭터를 누르면 눌렸다 돌아온다. 캐릭터 위에서 위로 쓸어도 페이지가 스크롤된다.

- [ ] **Step 5: Commit**

```bash
npm run lint && npm run build
git add lib/home-scene/cast.ts components/HomeScene.tsx components/HomeHero.module.css
git commit -m "Add narrow layout, reduced motion and touch handling to the home scene"
```

---

### Task 5: 한국어 홈 구성 (왁뿌팝 구역, 다시 우리 칸, 빠지는 구역)

**Files:**
- Create: `components/WakppopSpotlight.tsx`, `components/WakppopSpotlight.module.css`, `components/DasiUriCard.tsx`
- Modify: `lib/home-copy.ts`, `app/page.tsx`, `app/about/page.tsx`, `app/globals.css`(쓰이지 않게 된 `.studio-hero`·`.hero-*` 규칙은 en·ja가 아직 쓰므로 **이 작업에서는 지우지 않는다**)

**Interfaces:**
- Consumes: `Locale`, `homeCopy`.
- Produces:
  ```ts
  export default function WakppopSpotlight({ locale }: { locale: Locale }): JSX.Element;
  export default function DasiUriCard({ locale }: { locale: Locale }): JSX.Element;
  ```
- `homeCopy[locale]`에 추가하는 값:

| 키 | ko | en | ja |
|---|---|---|---|
| `spotEyebrow` | 대표 게임 | Our flagship game | 代表ゲーム |
| `spotTitle` | 깨고, 누르고, 늘리는 / 말랑한 손맛, 왁뿌팝 | Crack, squish and stretch. / Wakppop | 割って、押して、のばして。/ ワップポップ |
| `spotMore` | 왁뿌팝 구경하기 → | See Wakppop → | ワップポップを見る → |
| `spotMoreHref` | `/games/wakppop` | `/en/games/wakppop` | `/ja/games/wakppop` |
| `dasiTitle` | 무지개다리: 다시, 우리 | Rainbow Bridge: Pet Memorial | 虹の橋：また会おう |
| `dasiLine` | 무지개다리를 건넌 반려동물을 기억하는 추모 공간 | A gentle place to remember a pet you loved | 大切なペットをしのぶ場所 |
| `dasiWeb` | 웹에서 바로 하기 | Play on the web | ウェブ版を開く（韓国語） |

- [ ] **Step 1: `WakppopSpotlight` 작성**

구성: 머리말, `<h2>`(두 줄), 버튼 `App Store` · `Google Play`(새 탭, `rel="noopener noreferrer"`, `aria-label`에 "왁뿌팝" 포함) · `spotMore` 링크, 그리고 `/home/ball-real-perlite-lavender.webp` 왁뿌볼 하나(천천히 돌고, 누르면 눌림: 시안의 `.ball` 규칙). 스토어 주소는 `SITE.games.wakppop`에서 Global Constraints의 언어 규칙으로 만든다. 구역에 `id="wakppop"`.

- [ ] **Step 2: `DasiUriCard` 작성**

`<article>` 한 칸: `/icons/dasi-uri.png` 아이콘(56px), `dasiTitle`(`<h3>`), `dasiLine`, 링크 셋(App Store, Google Play, `dasiWeb` → `/dasi-uri/index.html`), ko에서만 `자세히 보기`(`/games/dasi-uri`). App Store는 `https://apps.apple.com/{kr|us|jp}/app/id6834628794`, Play는 `https://play.google.com/store/apps/details?id=com.letpang.dasiuri`(ja는 `&hl=ja`). 기존 `.portfolio-card` 모양을 재사용해 게임 카드와 같은 무게로 보이게 한다. 큰 그림 장면은 넣지 않는다.

- [ ] **Step 3: `app/page.tsx` 재구성**

순서: `HomeHero` → `WakppopSpotlight` → 게임 목록(`portfolio-section`, `id="games"` 유지, `YounggwibangBanner`만 제거, "다음 게임" 빈 칸 로직은 유지) → `DasiUriCard`(게임 목록 구역 안, 격자 바로 아래) → `hello-section`.
제거: `DasiUriFeature`, `studio-strip`, `studio-story`. `homeLd` 스크립트는 그대로.

- [ ] **Step 4: `/about`으로 옮기기**

`app/about/page.tsx`에는 이미 가치 세 가지(`about-values`)가 있다. 홈의 `studio-story` 세 항목(시작은 가볍게 / 배움도 놀이처럼 / 작은 디테일까지 다정하게)과 뜻이 겹치므로 **새로 추가하지 않는다**. 홈의 `studio-strip` 세 문구(조금씩 배우고 · 마음껏 놀고 · 기분 좋게 쉬어요)만 `about-intro` 구역 바로 위에 `studio-strip` 마크업 그대로 옮긴다.

- [ ] **Step 5: 확인**

Run: `npm run lint && npm run build`, 이어서 `npm run start` 후:
```bash
curl -s localhost:3000/ > /tmp/home.html
grep -c 'id="hero-heading"' /tmp/home.html            # 1
grep -c 'application/ld+json' /tmp/home.html           # 1 이상
for p in hangulpop japanese-pop hangulpop-travel hanja-explorer wakppop gachapop color-sense younggwibang; do grep -q "/games/$p" /tmp/home.html && echo ok $p || echo MISSING $p; done
grep -o 'apps.apple.com/kr/app/id6755481318' /tmp/home.html | head -1
grep -o 'com.dh.pastelothello' /tmp/home.html | head -1
grep -o 'id6834628794' /tmp/home.html | head -1
```
Expected: 첫 줄 `1`, 둘째 줄 1 이상, `ok` 8줄, 마지막 세 줄이 각각 출력된다.
브라우저에서 왁뿌팝 구역의 버튼 3개와 다시 우리 칸의 링크가 맞는 곳으로 가는지 눌러 본다.

- [ ] **Step 6: Commit**

```bash
git add components/WakppopSpotlight.tsx components/WakppopSpotlight.module.css components/DasiUriCard.tsx lib/home-copy.ts app/page.tsx app/about/page.tsx
git commit -m "Restructure the Korean home around the scene and the Wakppop spotlight"
```

---

### Task 6: 영어·일본어 홈

**Files:**
- Modify: `app/en/page.tsx`, `app/ja/page.tsx`, `app/en/about/page.tsx`, `app/ja/about/page.tsx`, `app/globals.css`

**Interfaces:**
- Consumes: `HomeHero`, `WakppopSpotlight`, `DasiUriCard`(모두 `locale` 인자).

- [ ] **Step 1: `/en`**

`studio-hero` 구역 → `<HomeHero locale="en" />`. 그 아래 `<WakppopSpotlight locale="en" />`. `DasiUriFeature`, `studio-strip`, `studio-story` 제거. 게임 목록(`englishGames` 6개)과 `hello-section`은 그대로. 게임 격자 아래 `<DasiUriCard locale="en" />`. `metadata`는 그대로. `studio-strip`은 Task 5와 같은 방식으로 `app/en/about/page.tsx`로 옮긴다.

- [ ] **Step 2: `/ja`**

`studio-hero` 구역 → `<HomeHero locale="ja" />`, 그 아래 `<WakppopSpotlight locale="ja" />`. `studio-story` 구역(다시 우리 소개가 들어 있음)을 없애고 게임 격자 아래 `<DasiUriCard locale="ja" />`를 둔다. 손으로 쓴 게임 목록 6개와 `metadata`, `lang="ja"`는 그대로. ja에는 가치 띠가 없으므로 about은 건드리지 않는다.

- [ ] **Step 3: 안 쓰게 된 스타일 정리**

`grep -rn "studio-hero\|hero-copy\|hero-world\|hero-highlight\|hero-description\|hero-actions\|hero-footnote\|dasi-feature\|dasi-scene\|dasi-landscape\|dasi-guardian\|dasi-dog\|dasi-cat" app components`로 남은 사용처를 확인하고, **사용처가 0인 클래스의 규칙만** `app/globals.css`에서 지운다. `components/DasiUriFeature.tsx`와 `components/YounggwibangBanner.tsx`는 사용처가 0이면 파일을 지운다(다른 페이지가 쓰면 둔다).

- [ ] **Step 4: 확인**

Run: `npm run lint && npm run build && npm run start`
```bash
for l in en ja; do curl -s localhost:3000/$l > /tmp/$l.html; grep -c 'id="hero-heading"' /tmp/$l.html; grep -c "/$l/games/wakppop" /tmp/$l.html; done
grep -o 'apps.apple.com/us/app/id6755481318' /tmp/en.html | head -1
grep -o 'apps.apple.com/jp/app/id6755481318' /tmp/ja.html | head -1
```
Expected: 각 언어에서 `1`과 1 이상, 그리고 두 주소가 출력된다.
브라우저: `/en`, `/ja`에서 장면이 돌고, 제목이 각 언어로, **말풍선은 한국어 홈과 똑같이** 뜬다. 머리글의 언어 전환으로 세 홈을 오가도 캐릭터가 두 벌 생기지 않는다.

- [ ] **Step 5: Commit**

```bash
git add app components
git commit -m "Bring the hill scene and Wakppop spotlight to the English and Japanese homes"
```

---

### Task 7: 마무리 점검

**Files:** 없음(문제가 나오면 해당 작업의 파일을 고친다)

- [ ] **Step 1: 설계서 11절의 7개 항목을 순서대로 확인**

1. `npm run build`, `npm run lint`, `npm test` 통과.
2. `/`, `/en`, `/ja`에서 30초 안에 설계서 6.2의 행동이 모두 보인다.
3. 1440×860과 375×812에서 캐릭터가 땅에 붙어 있고 주요 캐릭터가 서로 가리지 않는다.
4. 왁뿌팝 구역 버튼 3개가 맞는 주소로 간다(세 언어).
5. 원본 HTML에 `<h1>`이 있고, 개편 전의 구조화 데이터와 게임 링크가 언어별로 남아 있다. `git diff main -- app/sitemap.ts app/robots.ts`가 비어 있다.
6. 움직임 줄이기 설정에서 장면이 멈춰 있다.
7. `git diff main --stat -- app/games app/go`가 비어 있다.

- [ ] **Step 2: 무게 확인**

브라우저 Network 탭에서 `/`를 캐시 없이 열고 그림(`/home/`, `/_next/image`) 전송량 합계를 본다.
Expected: 첫 화면이 보일 때까지 받은 그림 2MB 이하. 넘으면 Task 1의 크기·품질을 한 단계 낮춘다.

- [ ] **Step 3: 사용자에게 넘김**

브랜치 `home-hero-redesign`을 푸시하지 않은 상태로 두고, 확인 결과와 화면 캡처(넓은 화면, 좁은 화면)를 사용자에게 보고한다. 합치기와 배포는 사용자의 지시를 기다린다.
