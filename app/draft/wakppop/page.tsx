import WakppopDraft from "@/components/WakppopDraft";

// 시안. 검색에 잡히지 않게 하고, 확정 전에는 올리지 않는다.
export const metadata = { title: "왁뿌팝 시안", robots: { index: false, follow: false } };
export default function Page() { return <div className="studio-subpage about-page"><WakppopDraft /></div>; }
