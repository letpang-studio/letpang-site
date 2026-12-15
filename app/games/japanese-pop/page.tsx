import HangulpopDrawer from "@/components/HangulpopDrawer";
import { fourthDrawerGames } from "@/lib/fourthDrawer";
import { findGamePage, gamePageMetadata, gamePageStructuredData } from "@/lib/gamePages";
const page = findGamePage("japanese-pop")!;
export const metadata = gamePageMetadata(page);
// 일어팝 소개도 네 번째 서랍 연출(한글팝과 같은 서랍). 예전 페이지는 /games/japanese-pop/classic 에 남겨 두었다(검색 제외).
export default function Page() {
  return <div className="studio-subpage about-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gamePageStructuredData(page)).replace(/</g, "\\u003c") }} />
    <HangulpopDrawer games={fourthDrawerGames} current="japanese-pop" />
  </div>;
}
