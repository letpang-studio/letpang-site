import StudioSupport from "@/components/StudioSupport";

export const metadata = {
  alternates: { canonical: "/ja/support", languages: { ko: "/support", en: "/en/support", ja: "/ja/support", "x-default": "/en/support" } },
  title: "サポート",
  description: "レットパンスタジオへのお問い合わせ・サポートのご案内です。",
};
export default function SupportPage() {
  return (
    <div className="studio-subpage about-page doc-page">
      <StudioSupport locale="ja" />
    </div>
  );
}
