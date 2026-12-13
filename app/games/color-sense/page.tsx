import ColorsenseDrawer from "@/components/ColorsenseDrawer";
import { findGamePage, gamePageMetadata, gamePageStructuredData } from "@/lib/gamePages";
const page = findGamePage("color-sense")!;
export const metadata = gamePageMetadata(page);
// 컬러냥(Color Sense) 소개는 다섯 번째 서랍 연출. 예전 페이지는 /games/color-sense/classic 에 남겨 두었다(검색 제외).
export default function Page() {
  return <div className="studio-subpage about-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gamePageStructuredData(page)).replace(/</g, "\\u003c") }} />
    <ColorsenseDrawer page={page} />
  </div>;
}
