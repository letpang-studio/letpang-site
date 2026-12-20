import type { Metadata } from "next";
import RequestQueue from "../../wakppop/requests/request-queue";

export const metadata: Metadata = {
  title: "함께 만들어요 · 요청 관리 | 가챠팝",
  robots: { index: false, follow: false },
};

export default function GachaRequestAdmin() {
  return <RequestQueue gacha />;
}
