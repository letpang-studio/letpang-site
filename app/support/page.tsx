import StudioSupport from "@/components/StudioSupport";

export const metadata = {
  alternates: { canonical: "/support", languages: { ko: "/support", en: "/en/support", ja: "/ja/support", "x-default": "/en/support" } },
  title: "고객지원",
  description: "게임 이용 문의와 협업 제안을 받는 렛팡 스튜디오 고객지원 안내입니다.",
};
export default function SupportPage() {
  return (
    <div className="studio-subpage about-page doc-page">
      <StudioSupport locale="ko" />
    </div>
  );
}
