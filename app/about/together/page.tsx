import TogetherDrawer from "@/components/TogetherDrawer";

export const metadata = {
  alternates: { canonical: "/about/together" },
  title: "맨 아래 칸",
  description: "서랍장 맨 아래, 이름표 없는 칸.",
  robots: { index: false, follow: false },
};
// 숨은 맨 아래 칸. 쪽지 조각을 맞추면 열린다. 검색에는 나오지 않게 한다(한국어만).
export default function Page() {
  return (
    <div className="studio-subpage about-page">
      <TogetherDrawer />
    </div>
  );
}
