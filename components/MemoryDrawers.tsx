import type React from "react";
import Link from "next/link";
import BottomDrawer, { StepBottom } from "./BottomDrawer";
import styles from "./MemoryDrawers.module.css";

/**
 * 기억의 서랍 줄. 세계관 페이지와 서랍 페이지(왁뿌팝·가챠팝·한글팝·컬러냥·약속한 밤·다시 만나)가 같은 줄을 쓴다.
 * 일곱 칸 가운데 열린 서랍은 빛나고 누르면 그 기억으로 간다. 지금 보고 있는 서랍은 고리로 표시한다.
 * 서랍 위 이름은 앱 이름이 아니라 서랍 제목(세계관 설정서 8-3). 앱 이름은 읽어 주는 이름에만 둔다.
 * 서랍 페이지는 한국어만 있어서, open이 false면(다른 언어) 첫 서랍만 빛난다.
 * 줄 아래에는 이름표 없는 맨 아래 칸이 하나 더 있다(한국어만, BottomDrawer).
 */
const DRAWERS = [
  { href: "/about", tag: "서랍을 닫다", label: "첫 번째 서랍, 서랍을 닫다" },
  { href: "/games/wakppop?from=about", tag: "솜사탕", label: "두 번째 서랍, 솜사탕 (왁뿌팝)" },
  { href: "/games/gachapop", tag: "접힌 쪽지", label: "세 번째 서랍, 접힌 쪽지 (가챠팝)" },
  { href: "/games/hangulpop", tag: "한 글자", label: "네 번째 서랍, 한 글자 (한글팝)" },
  { href: "/games/color-sense", tag: "고양이", label: "다섯 번째 서랍, 고양이 (컬러냥)" },
  { href: "/about/promise", tag: "약속한 밤", label: "여섯 번째 서랍, 약속한 밤" },
  { href: "/about/reunion", tag: "다시 만나", label: "일곱 번째 서랍, 다시 만나" },
];
const TOTAL = 7;

export default function MemoryDrawers({ current, open = true, awake = true, onCurrent }: { current: number; open?: boolean; awake?: boolean; onCurrent?: () => void }) {
  const lit = open ? DRAWERS : DRAWERS.slice(0, 1);
  return (
    <>
    <div className={`${styles.drawers} ${awake ? styles.awake : ""}`}>
      {lit.map((d, i) => {
        const n = i + 1, here = n === current;
        const inner = <span className={styles.tag} aria-hidden="true">{d.tag}</span>;
        if (here) return onCurrent
          ? <button key={n} type="button" className={`${styles.lit} ${styles.here}`} onClick={onCurrent} aria-current="page" aria-label={`${d.label} (지금 보는 서랍)`}>{inner}</button>
          : <i key={n} className={`${styles.lit} ${styles.here}`} aria-hidden="true">{open && inner}</i>;
        return <Link key={n} className={`${styles.lit} ${styles.open}`} style={{ "--d": `${2.2 + 1.6 * i}s` } as React.CSSProperties} href={d.href} aria-label={d.label}>{inner}</Link>;
      })}
      {Array.from({ length: TOTAL - lit.length }, (_, i) => <i key={`c${i}`} aria-hidden="true" />)}
    </div>
    {open && <BottomDrawer />}
    </>
  );
}

const ORDER = ["첫", "두", "세", "네", "다섯", "여섯", "일곱"];
/**
 * 서랍 페이지 맨 위의 길잡이: ‹ 이전 서랍 · "○ 번째 기억" · 다음 서랍 ›, 그 아래 일곱 칸 가운데 지금 자리를 알리는 점.
 * 점도 누르면 그 서랍으로 간다. 첫 서랍에는 이전이, 일곱 번째 서랍에는 다음이 없다.
 * 일곱 칸 아래의 옅은 한 줄은 숨은 맨 아래 칸이다. 그 칸의 페이지에서는 current를 8로 준다.
 */
export function DrawerStep({ current }: { current: number }) {
  const prev = DRAWERS[current - 2], next = DRAWERS[current];
  return (
    <nav className={styles.step} aria-label="서랍 이동">
      {prev ? <Link className={styles.arrow} href={prev.href} aria-label={`이전 서랍, ${prev.tag}`}>‹</Link> : <span className={styles.arrow} aria-hidden="true" />}
      <span className={styles.where}>
        {current > DRAWERS.length ? "맨 아래 칸" : `${ORDER[current - 1]} 번째 기억`}
        <span className={styles.dots}>
          {DRAWERS.map((d, i) => i + 1 === current ? <i key={d.href} aria-current="page" /> : <Link key={d.href} href={d.href} aria-label={d.label} />)}
        </span>
        <StepBottom here={current > DRAWERS.length} />
      </span>
      {next ? <Link className={styles.arrow} href={next.href} aria-label={`다음 서랍, ${next.tag}`}>›</Link> : <span className={styles.arrow} aria-hidden="true" />}
    </nav>
  );
}

/**
 * 서랍 페이지에서 "다른 서랍 열어 보기"를 누르면, 서랍이 닫힌 책상 위에 이 판이 뜬다(왁뿌팝·가챠팝이 똑같이 쓴다).
 * 부모 장면(.wpd-m, .gpd-m)에 pick 클래스가 붙으면 보인다. 지금 서랍을 누르거나 "이 서랍 다시 열기"를 누르면 onBack.
 */
export function DrawerPicker({ current, onBack }: { current: number; onBack: () => void }) {
  return (
    <div className={styles.picker} role="dialog" aria-label="서랍 고르기">
      <p className={styles.ask}>어느 서랍을 열어 볼까요?</p>
      <MemoryDrawers current={current} onCurrent={onBack} />
      <button type="button" className={styles.back} onClick={onBack}>이 서랍 다시 열기</button>
    </div>
  );
}
