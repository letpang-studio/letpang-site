// components/SiteFooter.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { FaThreads, FaYoutube } from "react-icons/fa6";
import { SITE } from "@/lib/site";

const gameLinks: [string, string][] = [["한글팝", "/games/hangulpop"], ["일어팝", "/games/japanese-pop"], ["한글팝 트래블", "/games/hangulpop-travel"], ["한자팝", "/games/hanja-explorer"], ["영퀴방", "/games/younggwibang"], ["왁뿌팝", "/games/wakppop"], ["가챠팝", "/games/gachapop"], ["컬러냥", "/games/color-sense"], ["무지개다리", "/games/dasi-uri"]];

export default function SiteFooter() {
  const pathname = usePathname();
  const en = pathname === "/en" || pathname.startsWith("/en/");
  const ja = pathname === "/ja" || pathname.startsWith("/ja/");
  const base = ja ? "/ja" : en ? "/en" : "";
  const t = ja ? { about: "世界観", support: "サポート", docs: "Letpang Docs", privacy: "プライバシーポリシー（英語）", terms: "利用規約（英語）", say: "いっしょに遊ぼう、パン！" }
    : en ? { about: "World", support: "Support", docs: "Letpang Docs", privacy: "Privacy policy", terms: "Terms of use", say: "Let's play. Pang!" }
    : { about: "스튜디오 소개", support: "고객지원", docs: "렛팡독스", privacy: "개인정보 처리방침", terms: "이용약관", say: "같이 놀자, 팡!" };
  const legal = ja ? "/en" : base;
  return (
    <footer className="sf">
      <div className="sf-top">
        <div className="sf-me">
          <Image src="/art/letpang-logo-v3.webp" alt={SITE.name} width={696} height={237} className="footer-logo-img" />
          <p>{t.say}</p>
        </div>
        <nav className="sf-col">
          <Link href={base ? `${base}/about` : "/studio"}>{t.about}</Link>
          <Link href={`${base}/support`}>{t.support}</Link>
          <a href="https://tools.letpang.com" target="_blank" rel="noopener noreferrer">{t.docs}</a>
        </nav>
        <nav className="sf-col">
          <Link href={`${legal}/privacy`}>{t.privacy}</Link>
          <Link href={`${legal}/terms`}>{t.terms}</Link>
        </nav>
        <div className="sf-col">
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <div className="sf-sns">
            <a href="https://www.youtube.com/@letpang" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube aria-hidden="true" /></a>
            <a href="https://www.threads.com/@let.pang" target="_blank" rel="noopener noreferrer" aria-label="Threads"><FaThreads aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      {!en && !ja && <nav className="sf-games" aria-label="렛팡 게임">
        {gameLinks.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}
      </nav>}
      <p className="sf-copy">© {new Date().getFullYear()} {SITE.name}</p>
    </footer>
  );
}
