import WorldStory from "@/components/WorldStory";

export const metadata = {
  alternates: { canonical: "/en/about", languages: { ko: "/about", en: "/en/about", ja: "/ja/about", "x-default": "/en/about" } },
  title: "World",
  description: "When the lights go out, the little things on the desk open their eyes.",
};
export default function EnglishAbout() {
  return (
    <div className="studio-subpage about-page">
      <WorldStory locale="en" />
    </div>
  );
}
