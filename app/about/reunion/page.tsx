import ReunionDrawer from "@/components/ReunionDrawer";

export const metadata = {
  alternates: { canonical: "/about/reunion" },
  title: "다시 만나",
  description: "2시 22분, 다시 스탠드를 켠 밤.",
};
// 일곱 번째 서랍 '다시 만나'. 앱이 없는 칸이라 세계관 페이지 아래에 둔다(한국어만).
export default function Page() {
  return (
    <div className="studio-subpage about-page">
      <ReunionDrawer />
    </div>
  );
}
