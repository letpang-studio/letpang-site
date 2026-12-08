import WorldStory from "@/components/WorldStory";

export const metadata = {
  alternates: { canonical: "/ja/about", languages: { ko: "/about", en: "/en/about", ja: "/ja/about", "x-default": "/en/about" } },
  title: "世界観",
  description: "灯りが消えると、机の上の小さなものたちが目を覚まします。",
};
export default function JapaneseAbout() {
  return (
    <div className="studio-subpage about-page">
      <WorldStory locale="ja" />
    </div>
  );
}
