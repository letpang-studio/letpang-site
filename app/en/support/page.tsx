import StudioSupport from "@/components/StudioSupport";

export const metadata = {
  alternates: { canonical: "/en/support", languages: { ko: "/support", en: "/en/support", ja: "/ja/support", "x-default": "/en/support" } },
  title: "Support",
  description: "Contact Letpang Studio for game support and business enquiries.",
};
export default function SupportPage() {
  return (
    <div className="studio-subpage about-page doc-page">
      <StudioSupport locale="en" />
    </div>
  );
}
