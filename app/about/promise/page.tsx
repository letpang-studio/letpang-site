import PromiseDrawer from "@/components/PromiseDrawer";

export const metadata = {
  alternates: { canonical: "/about/promise" },
  title: "약속한 밤",
  description: "2시 22분, 스탠드를 켠 밤.",
};
// 여섯 번째 서랍 '약속한 밤'. 앱이 없는 칸이라 세계관 페이지 아래에 둔다(한국어만).
export default function Page() {
  return (
    <div className="studio-subpage about-page">
      <PromiseDrawer />
    </div>
  );
}
