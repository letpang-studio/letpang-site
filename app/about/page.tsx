import StudioSupport from "@/components/StudioSupport";
import WorldStory from "@/components/WorldStory";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  alternates: { canonical: "/about", languages: { ko: "/about", en: "/en/about", ja: "/ja/about", "x-default": "/en/about" } },
  title: "세계관",
  description: "불이 꺼지면, 책상 위 작은 것들이 눈을 떠요.",
};
export default function AboutPage() {
  return (
    <div className="studio-subpage about-page">
      <WorldStory locale="ko" />
      <StudioSupport locale="ko" />
      <Link href="/" className="text-link"><ArrowLeft size={16} aria-hidden="true" />홈으로 돌아가기</Link>
    </div>
  );
}
