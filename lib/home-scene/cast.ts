// 홈 첫 화면 장면의 등장인물과 대사. 그림은 public/home/ 에 있다(design/home-hero/build.py 가 만든다).
export type Role =
  | "quiz" | "leader" | "follower" | "machine" | "gacha" | "explorer" | "ball"
  | "poker" | "squish" | "duo" | "sway" | "leaper";

/** x: 가로 위치(0~1) · d: 깊이(0 먼 언덕 ~ 1 맨 앞) · s: 크기 · role: 캐릭터별 행동 */
export type Actor = {
  img: string; x: number; d: number; s: number; role: Role;
  poses?: ("side" | "back" | "blink")[];   // 정면 말고 따로 그림이 있는 모습
  talk?: 1;                 // 말풍선을 쓰는 캐릭터
  fixed?: 1;                // 눌러도 반응하지 않고 기울지 않는 소품
  gap?: number;             // follower: 대장과의 거리
  range?: [number, number]; // 돌아다니는 가로 범위
};
/** 하늘에 떠 있는 것: [그림, x, y, 크기, 가로 이동 속도] */
export type Floater = [img: string, x: number, y: number, s: number, vx: number];
export type Cast = { actors: Actor[]; floaters: Floater[] };

const S = "squishy-studio-20261025--";
const ALL: Actor["poses"] = ["side", "back", "blink"];

export const WIDE: Cast = {
  actors: [
    // 한자팝·한글팝·일어팝: 맨 앞 가운데에서 셋이 퀴즈 (한글팝이 가운데). 이 셋의 순서가 QUIZ의 번호다.
    { img: "hangul.webp",   poses: ALL, x: 0.50,  d: 0.92, s: 0.26, role: "quiz", talk: 1 },
    { img: "japanese.webp", poses: ALL, x: 0.628, d: 0.90, s: 0.26, role: "quiz", talk: 1 },
    { img: "hanja.webp",    poses: ALL, x: 0.372, d: 0.90, s: 0.26, role: "quiz", talk: 1 },
    // 한글팝 트래블: 앞 언덕 능선을 따라 오르내리며 지나가고, 조연들이 졸졸 따라감
    { img: "travel.webp", poses: ALL, x: -0.12, d: 0.40, s: 0.30, role: "leader", talk: 1 },
    { img: S + "lemon-duck.webp",       x: -0.2, d: 0.41, s: 0.15, role: "follower", poses: ["side"], gap: 0.07 },
    { img: S + "penguin-soft.webp",     x: -0.3, d: 0.43, s: 0.16, role: "follower", poses: ["side"], gap: 0.125 },
    { img: S + "strawberry-bunny.webp", x: -0.4, d: 0.42, s: 0.16, role: "follower", poses: ["side"], gap: 0.18 },
    // 가챠팝 푸딩: 뽑기 기계를 돌려 캡슐에서 친구를 뽑음
    { img: "gacha-machine.webp", x: 0.085, d: 0.74, s: 0.30, role: "machine", fixed: 1 },
    { img: "gacha.webp", poses: ALL, x: 0.205, d: 0.76, s: 0.24, role: "gacha" },
    // 고양이: 초록 언덕 위에서 왁뿌볼을 톡 쳐서 굴림(공은 비탈을 따라 굴러 내려감)
    { img: "cat.webp", poses: ALL, x: 0.62, d: 0.2, s: 0.25, role: "explorer", range: [0.54, 0.84] },
    { img: "ball-real-perlite-peach.webp", x: 0.70, d: 0.21, s: 0.12, role: "ball", range: [0.54, 0.84] },
    // 시바: 초록 언덕 자락에서 말랑이를 코로 콕콕
    { img: S + "shiba-bun.webp",   x: 0.30,  d: 0.18, s: 0.20, role: "poker" },
    { img: S + "marshmallow.webp", x: 0.352, d: 0.2,  s: 0.12, role: "squish" },
    // 영퀴방 포포·코니: 소파에 나란히 앉아 정면을 보다가 서로 기댐(소파는 가만히)
    { img: "sofa-duo.webp", x: 0.845, d: 0.74, s: 0.50, role: "duo", fixed: 1 },
    // 조연
    { img: S + "panda-mochi.webp", x: 0.2,  d: 0.04, s: 0.20, role: "sway" },
    { img: S + "frog-mochi.webp",  x: 0.93, d: 0.16, s: 0.19, role: "leaper", range: [0.9, 0.96] },
  ],
  floaters: [
    ["ball-real-perlite-lemon.webp", 0.12, 0.14, 0.075, 0], ["ball-real-cotton-candy.webp", 0.88, 0.12, 0.065, 0],
    ["wakppu-shapes--star-v2.webp", 0.95, 0.30, 0.05, 0], [S + "cloud-soft.webp", 0.26, 0.07, 0.07, 0.004],
    [S + "whale-soft.webp", 0.6, 0.1, 0.09, 0.012],   // 고래는 하늘을 천천히 헤엄침
  ],
};

/** 좁은 화면(가로 760 이하): 주요 캐릭터만 남기고 서로 가리지 않게 다시 놓는다. */
export const NARROW: Cast = {
  actors: [
    { img: "hangul.webp",   poses: ALL, x: 0.50, d: 0.96, s: 0.25, role: "quiz", talk: 1 },
    { img: "japanese.webp", poses: ALL, x: 0.81, d: 0.94, s: 0.25, role: "quiz", talk: 1 },
    { img: "hanja.webp",    poses: ALL, x: 0.19, d: 0.94, s: 0.25, role: "quiz", talk: 1 },
    { img: "travel.webp", poses: ALL, x: -0.2, d: 0.34, s: 0.30, role: "leader", talk: 1 },
    { img: S + "lemon-duck.webp",       x: -0.4, d: 0.35, s: 0.15, role: "follower", poses: ["side"], gap: 0.16 },
    { img: S + "penguin-soft.webp",     x: -0.6, d: 0.36, s: 0.16, role: "follower", poses: ["side"], gap: 0.29 },
    { img: S + "strawberry-bunny.webp", x: -0.8, d: 0.35, s: 0.16, role: "follower", poses: ["side"], gap: 0.42 },
    { img: "gacha-machine.webp", x: 0.12, d: 0.55, s: 0.27, role: "machine", fixed: 1 },
    { img: "gacha.webp", poses: ALL, x: 0.32, d: 0.57, s: 0.22, role: "gacha" },
    { img: "sofa-duo.webp", x: 0.73, d: 0.56, s: 0.44, role: "duo", fixed: 1 },
  ],
  floaters: [["ball-real-perlite-lemon.webp", 0.14, 0.09, 0.09, 0], [S + "cloud-soft.webp", 0.78, 0.07, 0.1, 0.004]],
};

/** 퀴즈: [묻는 캐릭터, 문제, 답하는 캐릭터, 답]  (0 한글팝 · 1 일어팝 · 2 한자팝). 세 언어 홈에서 같은 문구를 쓴다. */
export const QUIZ: [asker: number, question: string, answerer: number, answer: string][] = [
  [2, "山 ?", 0, "산!"], [1, "ありがとう ?", 0, "고마워!"], [0, "물 ?", 2, "水!"],
  [0, "안녕 ?", 1, "こんにちは!"], [2, "月 ?", 1, "つき!"], [1, "ねこ ?", 2, "猫!"],
];
export const CHEER = ["딩동댕!", "ピンポン!", "正解!"];
export const GREET = ["안녕하세요!", "반가워요!", "좋은 하루예요!", "또 만나요!"];
/** 뽑기에서 차례로 나오는 친구들 */
export const PRIZES = [S + "peach-hamster.webp", S + "baby-seal.webp", "wakppu-new-20261025--starlight-unicorn.webp", "wakppu-shapes--bear-v1.webp", S + "strawberry-mushroom.webp"];
/** 소파 그림 위에 따로 얹는 두 캐릭터: [이름, 기울 때 축이 되는 엉덩이 위치(%), 기우는 방향] */
export const SITTERS: [name: string, origin: string, lean: number][] = [["popo", "35.3% 76.1%", 1], ["coni", "64.4% 76.1%", -1]];

/** 움직임 줄이기용 한 장면: 걸어 들어오는 일행을 화면 안에 세워 둔다. */
export function stillCast(cast: Cast): Cast {
  const gaps = cast.actors.filter(a => a.role === "follower").map(a => a.gap ?? 0.1);
  const leaderX = Math.max(0.3, Math.max(0, ...gaps) + 0.08);
  return { ...cast, actors: cast.actors.map(a =>
    a.role === "leader" ? { ...a, x: leaderX } : a.role === "follower" ? { ...a, x: leaderX - (a.gap ?? 0.1) } : a) };
}
