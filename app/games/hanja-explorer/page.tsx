import HangulpopDrawer from "@/components/HangulpopDrawer";
import { fourthDrawerGames } from "@/lib/fourthDrawer";
import { hanjaMetadata, hanjaStructuredData } from "@/lib/hanjapop";
export const metadata = hanjaMetadata("ko");
// 한자팝 소개(한국어)도 네 번째 서랍 연출(한글팝과 같은 서랍). 예전 페이지는 /games/hanja-explorer/classic 에 남겨 두었다(검색 제외). 영어 페이지는 그대로다.
export default function Page() {
  return <div className="studio-subpage about-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hanjaStructuredData("ko")).replace(/</g, "\\u003c") }} />
    <HangulpopDrawer games={fourthDrawerGames} current="hanja-explorer" />
  </div>;
}
