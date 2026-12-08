// components/SiteHeader.tsx
"use client";
import Link from "next/link";
import {waxballSitePath} from "@/lib/waxball-site";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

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
    if (["/", "/about", "/support", "/games/wakppop"].includes(pagePath)) return true;
    return code === "en" && ["/privacy", "/terms", "/games/hanja-explorer", "/games/hanja-explorer/privacy"].includes(pagePath);
  };
  useEffect(() => { document.documentElement.lang = japanese ? "ja" : english ? "en" : "ko"; }, [english, japanese]);
  
  const locale = japanese ? "ja" : english ? "en" : "ko";
  const navItems = [
    { href: `${base}/#games`, label: japanese ? "ゲーム" : english ? "Games" : "게임" },
    { href: `${base}/about`, label: japanese ? "紹介" : english ? "About" : "소개" },
  ];

  const externalItems = [
    { href: waxballSitePath(locale), label: japanese ? "ワックスボール・スクイーズ・スライム" : english ? "Wax Balls · Squishies · Slime" : "왁뿌볼 · 말랑이 · 슬라임", className: "nav-external nav-waxball" },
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
        {externalItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={item.className}
          >
            {item.label}
          </a>
        ))}
        <label className="language-picker">
          <span aria-hidden="true">🌐</span>
          <select
            aria-label={japanese ? "言語を選択" : english ? "Select language" : "언어 선택"}
            value={locale}
            onChange={(event) => {
              const prefix = event.target.value === "ko" ? "" : `/${event.target.value}`;
              const target = `${prefix}${pagePath === "/" ? "" : pagePath}` || "/";
              router.push(`${target}${window.location.search}${window.location.hash}`, { scroll: false });
            }}
          >
            {languages.map(({ code, label }) => (
              <option key={code} value={code} lang={code} disabled={!hasTranslation(code)}>
                {label}{!hasTranslation(code) ? (japanese ? "（翻訳準備中）" : english ? " (coming soon)" : " (번역 준비 중)") : ""}
              </option>
            ))}
          </select>
        </label>
      </nav>
    </div>
  );
}
