import type { Metadata } from "next";
export const metadata: Metadata = {
  title: { default: "レットパンスタジオ — 毎日に小さな楽しみを", template: "%s | Letpang Studio" },
  description: "韓国語学習、ASMR、パズル。レットパンスタジオのiPhone・Android向けゲームとアプリをご紹介します。",
  openGraph: { locale: "ja_JP", siteName: "Letpang Studio", title: "レットパンスタジオ", description: "学んで、遊んで、ひと休み。レットパンのゲームとアプリ。", images: [{ url: "/art/letpang-share-v2.jpg", width: 1200, height: 630, alt: "小さな庭で遊ぶレットパンのキャラクター" }] },
  twitter: { card: "summary_large_image", title: "レットパンスタジオ", description: "学んで、遊んで、ひと休み。レットパンのゲームとアプリ。", images: ["/art/letpang-share-v2.jpg"] },
};
export default function JapaneseLayout({ children }: { children: React.ReactNode }) { return <div lang="ja">{children}</div>; }
