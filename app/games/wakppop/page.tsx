import WakppopDrawer from "@/components/WakppopDrawer";
import { wakppopMetadata, wakppopStructuredData } from "@/lib/wakppop";
export const metadata = wakppopMetadata("ko");
// 한국어 왁뿌팝 소개는 서랍 연출. 예전 페이지는 /games/wakppop/classic 에 남겨 두었다(검색 제외).
export default function Page() {
  return <div className="studio-subpage about-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(wakppopStructuredData("ko", { faq: false })).replace(/</g, "\\u003c") }} />
    <WakppopDrawer />
  </div>;
}
