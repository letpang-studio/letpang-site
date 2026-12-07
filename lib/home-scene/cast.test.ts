import test from "node:test";
import assert from "node:assert/strict";
import { WIDE, NARROW, stillCast } from "./cast.ts";

test("멈춘 장면: 모든 캐릭터가 화면 안에 서 있다", () => {
  for (const cast of [WIDE, NARROW]) {
    const still = stillCast(cast);
    assert.equal(still.actors.length, cast.actors.length);
    for (const a of still.actors) assert.ok(a.x >= 0.03 && a.x <= 0.97, `${a.img} x=${a.x}`);
  }
});
test("멈춘 장면: 조연은 대장 뒤에 간격대로 선다", () => {
  const still = stillCast(NARROW), leader = still.actors.find(a => a.role === "leader")!;
  for (const f of still.actors.filter(a => a.role === "follower")) assert.ok(Math.abs(leader.x - f.gap! - f.x) < 1e-9);
});
