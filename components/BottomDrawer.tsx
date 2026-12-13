"use client";
import { useSyncExternalStore } from "react";
import Link from "next/link";
import styles from "./MemoryDrawers.module.css";

/** 한 번 맨 아래 칸을 연 기기인지: 그 기기에만 적어 둔다(서버 없음) */
export const TOGETHER_KEY = "letpang-together";
const noop = () => () => {};
const read = () => { try { return localStorage.getItem(TOGETHER_KEY) === "open"; } catch { return false; } };

/**
 * 서랍 줄 아래의 숨은 맨 아래 칸. 평소에는 이름표 없는 어두운 칸이고, 누르면 쪽지를 맞추는 곳으로 간다.
 * 한 번 연 기기에서는 금빛이 켜지고 이름표가 붙는다.
 */
export const useTogetherOpen = () => useSyncExternalStore(noop, read, () => false);

export default function BottomDrawer() {
  const lit = useTogetherOpen();
  return (
    <Link className={`${styles.bottom} ${lit ? styles.bottomLit : ""}`} href="/about/together" aria-label={lit ? "맨 아래 칸, 같이 놀자" : "맨 아래 칸"}>
      {lit && <span aria-hidden="true">같이 놀자</span>}
    </Link>
  );
}

/** 서랍 페이지 맨 위 길잡이의 맨 아래 칸: 일곱 칸 아래의 넓고 옅은 한 줄. 이름표가 없고, 한 번 연 기기에서만 금빛이 돈다 */
export function StepBottom({ here }: { here: boolean }) {
  const lit = useTogetherOpen();
  const cls = `${styles.stepBottom} ${lit ? styles.stepBottomLit : ""}`;
  return here
    ? <i className={`${cls} ${styles.stepBottomHere}`} aria-current="page" />
    : <Link className={cls} href="/about/together" aria-label={lit ? "맨 아래 칸, 같이 놀자" : "맨 아래 칸"} />;
}
