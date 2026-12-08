// components/SiteFooter.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { SITE } from "@/lib/site";

const gameLinks: [string, string][] = [["한글팝", "/games/hangulpop"], ["일어팝", "/games/japanese-pop"], ["한글팝 트래블", "/games/hangulpop-travel"], ["한자팝", "/games/hanja-explorer"], ["영퀴방", "/games/younggwibang"], ["왁뿌팝", "/games/wakppop"], ["가챠팝", "/games/gachapop"], ["Color Sense", "/games/color-sense"], ["무지개다리", "/games/dasi-uri"]];

export default function SiteFooter() {
  const pathname = usePathname();
  const en = pathname === "/en" || pathname.startsWith("/en/");
  const ja = pathname === "/ja" || pathname.startsWith("/ja/");
  const base = ja ? "/ja" : en ? "/en" : "";
  return (
    <footer className="footer-content">
      <div className="footer-grid">
        <div className="footer-section">
          <h3 className="footer-title">
            <Image src="/art/letpang-logo-v3.webp" alt={SITE.name} width={696} height={237} className="footer-logo-img" />
          </h3>
          <p className="footer-desc">{ja ? "ゲームとアプリを作るインディースタジオです。" : en ? "A small indie studio making games with a little warmth." : "작지만 따뜻한 게임을 만드는 인디 스튜디오입니다."}</p>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-heading">{ja ? "サイト案内" : en ? "Explore" : "바로가기"}</h4>
          <nav className="footer-links">
            <Link href={`${base}/about`}>{ja ? "スタジオ紹介" : en ? "About the studio" : "스튜디오 소개"}</Link>
            <Link href={`${base}/about#support`}>{ja ? "サポート" : en ? "Support" : "고객지원"}</Link>
          </nav>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-heading">{ja ? "法的情報" : en ? "Legal" : "법적 고지"}</h4>
          <nav className="footer-links">
            <Link href={`${ja ? "/en" : base}/privacy`}>{ja ? "プライバシーポリシー（英語）" : en ? "Privacy policy" : "개인정보 처리방침"}</Link>
            <Link href={`${ja ? "/en" : base}/terms`}>{ja ? "利用規約（英語）" : en ? "Terms of use" : "이용약관"}</Link>
          </nav>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-heading">{ja ? "お問い合わせ" : en ? "Get in touch" : "문의"}</h4>
          <a href={`mailto:${SITE.email}`} className="footer-email">
            {SITE.email}
          </a>
        </div>
      </div>
      
      {!en && !ja && <nav className="footer-games" aria-label="렛팡 게임">
        <span>GAMES</span>
        {gameLinks.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}
      </nav>}

      <nav className="footer-services" aria-label={ja ? "レットパンのその他のサービス" : en ? "Other Letpang services" : "렛팡의 다른 서비스"}>
        <span>{ja ? "その他のサービス" : en ? "OTHER SERVICES" : "렛팡의 다른 서비스"}</span>
        <a href="https://tools.letpang.com" target="_blank" rel="noopener noreferrer">
          {ja ? "Letpang Docs · HWPX文書変換" : en ? "Letpang Docs · HWPX Converter" : "렛팡독스 · HWPX 문서 변환기"}
        </a>
      </nav>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
      </div>
    </footer>
  );
}
