// 말랑 언덕 배경(1280×720 기준)에서 잰 세 언덕의 능선 높이. 가로 80픽셀 간격.
const RIDGE = {
  far:   [378, 362, 345, 333, 328, 332, 345, 362, 380, 367, 354, 351, 357, 374, 394, 397, 391],
  mid:   [429, 432, 443, 452, 449, 437, 423, 405, 384, 367, 354, 351, 357, 374, 394, 414, 429],
  front: [499, 484, 473, 469, 469, 474, 481, 486, 485, 477, 466, 458, 456, 459, 464, 474, 485],
};
const IMG_W = 1280, IMG_H = 720;

/** 무대의 픽셀 크기 */
export type Viewport = { W: number; H: number };

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

function ridge(name: keyof typeof RIDGE, ix: number) {
  const r = RIDGE[name], k = clamp(ix / 80, 0, r.length - 1.001), i = Math.floor(k), f = k - i, e = f * f * (3 - 2 * f);
  return r[i] + (r[i + 1] - r[i]) * e;
}

/**
 * 발이 닿는 화면 y(픽셀). x: 가로 0~1, d: 깊이 0(먼 언덕)~1(맨 앞).
 * 배경은 화면을 꽉 채우고 아래에 맞춰 그려지므로, 화면 위치를 그림 좌표로 바꿔 능선 높이를 읽는다.
 */
export function groundY(x: number, d: number, { W, H }: Viewport): number {
  const sc = Math.max(W / IMG_W, H / IMG_H), ix = (x * W - (W - IMG_W * sc) / 2) / sc;
  const front = ridge("front", ix), mid = Math.min(ridge("mid", ix), front - 10), far = Math.min(ridge("far", ix), mid);
  let iy;
  if (d >= 0.3) iy = front + 12 + (d - 0.3) / 0.7 * (690 - 12 - front);      // 앞 언덕: 능선에서 화면 아래까지
  else if (d >= 0.12) iy = mid + 16 + (d - 0.12) / 0.18 * (front - mid - 16);   // 초록 언덕
  else iy = far + 14 + d / 0.12 * (mid - far);                                 // 먼 보라 언덕
  return H - (IMG_H - iy) * sc;
}

/** 땅의 기울기(dy/dx). 오른쪽으로 내리막이면 양수. */
export function slope(x: number, d: number, v: Viewport): number {
  return (groundY(x + 0.01, d, v) - groundY(x - 0.01, d, v)) / (0.02 * v.W);
}

/** 캐릭터 하나의 크기와 발 위치. s: 기준 크기 비율. */
export function place(x: number, d: number, s: number, v: Viewport): { size: number; gx: number; gy: number } {
  const unit = Math.min(v.W, v.H) * (v.W < 640 ? 1.1 : 1);
  return { size: s * unit * (0.38 + 0.67 * d), gx: x * v.W, gy: groundY(x, d, v) };
}
