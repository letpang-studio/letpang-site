import GameDetailPage from "@/components/GameDetailPage";
import { findGamePage, gamePageMetadata } from "@/lib/gamePages";
const page = findGamePage("color-sense")!;
// 서랍 연출로 바꾸기 전 Color Sense 소개 페이지. 나중에 참고하려고 그대로 남겨 둔다. 검색에는 잡히지 않게 한다.
export const metadata = { ...gamePageMetadata(page), robots: { index: false, follow: false } };
export default function Page() { return <GameDetailPage page={page} />; }
