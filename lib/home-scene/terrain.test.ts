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
  near(place(0.5, 1, 0.2, base).size, 0.2 * 720 * 1.05);
  assert.ok(place(0.5, 0, 0.2, base).size < place(0.5, 1, 0.2, base).size);
});
