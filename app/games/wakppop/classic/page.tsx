import WakppopPage from "@/components/WakppopPage";
import { wakppopMetadata } from "@/lib/wakppop";
// 서랍 연출로 바꾸기 전 한국어 소개 페이지. 나중에 참고하려고 그대로 남겨 둔다. 검색에는 잡히지 않게 한다.
export const metadata = { ...wakppopMetadata("ko"), robots: { index: false, follow: false }, alternates: { canonical: "/games/wakppop" } };
export default function Page() { return <WakppopPage locale="ko" />; }
