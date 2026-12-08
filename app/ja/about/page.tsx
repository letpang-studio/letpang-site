import StudioSupport from "@/components/StudioSupport";
import WorldStory from "@/components/WorldStory";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  alternates: { canonical: "/ja/about", languages: { ko: "/about", en: "/en/about", ja: "/ja/about", "x-default": "/en/about" } },
  title: "世界観",
  description: "灯りが消えると、机の上の小さなものたちが目を覚まします。",
};
export default function JapaneseAbout() {
  return (
    <div className="studio-subpage about-page">
      <WorldStory locale="ja" />
      <StudioSupport locale="ja" />
      <Link href="/ja" className="text-link"><ArrowLeft size={16} aria-hidden="true" />ホームに戻る</Link>
    </div>
  );
}
