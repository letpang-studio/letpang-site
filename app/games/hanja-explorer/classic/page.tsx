import HanjaPopPage from "@/components/HanjaPopPage";
import { hanjaMetadata } from "@/lib/hanjapop";
// 서랍 연출로 바꾸기 전 한자팝 소개 페이지. 나중에 참고하려고 그대로 남겨 둔다. 검색에는 잡히지 않게 한다.
export const metadata = { ...hanjaMetadata("ko"), robots: { index: false, follow: false } };
export default function Page() { return <HanjaPopPage locale="ko" />; }
