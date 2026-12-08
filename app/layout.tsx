// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const shareDescription = "한글팝 · 일어팝 · 한글팝 트래블 · 한자팝 · 왁뿌팝 · 가챠팝 · 컬러센스 · 영퀴방";

export const metadata: Metadata = {
  title: {
    default: "Letpang Studio",
    template: "%s | Letpang Studio",
  },
  description: "게임으로 배우는 한글팝, 여행 일본어 일어팝부터 한자팝, 왁뿌팝, 가챠팝, Color Sense, 이모지 영화퀴즈 영퀴방까지. 배움과 놀이를 만드는 렛팡 스튜디오의 iOS·Android 앱을 만나보세요.",
  keywords: ["렛팡", "Letpang", "한글팝", "Hangul Pop", "한국어 학습", "상황별 한국어", "일어팝", "여행 일본어", "일본어 회화", "게임 스튜디오", "한자팝", "한자", "한자 학습 게임", "어린이 한자", "왁뿌팝", "Color Sense: 고양이 색 찾기", "영퀴방", "이모지 영화퀴즈", "영화 퀴즈", "캐주얼 게임", "모바일 게임", "무료 게임"],
  metadataBase: new URL("https://www.letpang.com"),
  openGraph: {
    title: "Letpang Studio",
    description: shareDescription,
    url: "https://www.letpang.com",
    siteName: "Letpang Studio",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/art/letpang-share-v2.jpg",
        width: 1200,
        height: 630,
        alt: "렛팡 스튜디오의 작은 놀이 세계",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Letpang Studio",
    description: shareDescription,
    images: ["/art/letpang-share-v2.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.letpang.com",
    languages: { ko: "/", en: "/en", ja: "/ja", "x-default": "/en" },
  },
  verification: {
    other: {
      "naver-site-verification": [
        "b72b48c691a43c63b14581fe4da34b1f871e6a8f",
        "3aabb2ce1141ff53ecef6ac88282e5f0ebb752e7",
      ],
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8731380411071344"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <div className="header">
          <div className="container">
            <SiteHeader />
          </div>
        </div>

        <main className="container main">{children}</main>

        <div className="footer">
          <div className="container">
            <SiteFooter />
          </div>
        </div>
      </body>
    </html>
  );
}
