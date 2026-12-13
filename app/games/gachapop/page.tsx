import GachapopDrawer from "@/components/GachapopDrawer";
import { findGamePage, gamePageMetadata, gamePageStructuredData } from "@/lib/gamePages";
const page = findGamePage("gachapop")!;
export const metadata = gamePageMetadata(page);
// 가챠팝 소개는 세 번째 서랍 연출. 예전 페이지는 /games/gachapop/classic 에 남겨 두었다(검색 제외).
export default function Page() {
  return <div className="studio-subpage about-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gamePageStructuredData(page)).replace(/</g, "\\u003c") }} />
    <GachapopDrawer page={page} />
  </div>;
}
