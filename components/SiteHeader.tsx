// components/SiteHeader.tsx
"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function SiteHeader() {
  const pathname = usePathname();
  const english = pathname === "/en" || pathname.startsWith("/en/");
  const japanese = pathname === "/ja" || pathname.startsWith("/ja/");
  const base = japanese ? "/ja" : english ? "/en" : "";
  const router = useRouter();
  const pagePath = pathname.replace(/^\/(en|ja)(?=\/|$)/, "") || "/";
  const languages = [
    { code: "ko", label: "한국어" },
    { code: "en", label: "English" },
    { code: "ja", label: "日本語" },
  ];
  const hasTranslation = (code: string) => {
    if (code === "ko") return true;
    if (["/", "/about", "/studio", "/support", "/games/wakppop"].includes(pagePath)) return true;
    return code === "en" && ["/privacy", "/terms", "/games/hanja-explorer", "/games/hanja-explorer/privacy"].includes(pagePath);
  };
  useEffect(() => { document.documentElement.lang = japanese ? "ja" : english ? "en" : "ko"; }, [english, japanese]);
  
  const locale = japanese ? "ja" : english ? "en" : "ko";
  // 언어 고르기: 브라우저 기본 목록 대신 사이트 모양에 맞춘 작은 판. 밖을 누르거나 Esc를 누르면 닫힌다
  const [langOpen, setLangOpen] = useState(false);
  const picker = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!langOpen) return;
    const away = (e: PointerEvent) => { if (!picker.current?.contains(e.target as Node)) setLangOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setLangOpen(false); };
    document.addEventListener("pointerdown", away); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [langOpen]);
  const soon = japanese ? "翻訳準備中" : english ? "coming soon" : "번역 준비 중";
  const navItems = [
    { href: `${base}/games`, label: japanese ? "あそび部屋" : english ? "Playroom" : "놀이방" },
    { href: `${base}/about`, label: japanese ? "世界観" : english ? "World" : "세계관" },
  ];

  return (
    <div className="nav">
      <Link href={base || "/"} className="brand" aria-label="Letpang Studio">
        <div className="brand-text">
          <Image src="/art/letpang-logo-v3.webp" alt="Letpang Studio" width={696} height={237} className="brand-logo-img" priority />
        </div>
      </Link>

      <nav className="navLinks" aria-label="Primary">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={pathname === item.href ? "active" : ""}
          >
            {item.label}
          </Link>
        ))}
        <div className="language-picker" ref={picker}>
          <button type="button" className="language-toggle" aria-haspopup="menu" aria-expanded={langOpen} aria-label={japanese ? "言語を選択" : english ? "Select language" : "언어 선택"} onClick={() => setLangOpen(!langOpen)}>English</button>
          {langOpen && (
            <div className="language-menu" role="menu">
              {languages.map(({ code, label }) => (
                <button key={code} type="button" role="menuitemradio" aria-checked={code === locale} lang={code} disabled={!hasTranslation(code)}
                  onClick={() => {
                    setLangOpen(false);
                    if (code === locale) return;
                    const prefix = code === "ko" ? "" : `/${code}`;
                    const target = `${prefix}${pagePath === "/" ? "" : pagePath}` || "/";
                    router.push(`${target}${window.location.search}${window.location.hash}`, { scroll: false });
                  }}>
                  <span>{label}</span>
                  {!hasTranslation(code) && <small lang={locale}>{soon}</small>}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}
