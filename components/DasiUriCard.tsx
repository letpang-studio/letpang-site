import Image from "next/image";
import Link from "next/link";
import { homeCopy, storeUrls, type Locale } from "@/lib/home-copy";

/** 게임 목록 아래에 두는 '다시, 우리' 작은 칸 */
export default function DasiUriCard({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  const url = storeUrls(locale, "https://apps.apple.com/kr/app/id6834628794", "https://play.google.com/store/apps/details?id=com.letpang.dasiuri");
  return (
    <article className="portfolio-card dasi-card" lang={locale}>
      <Image src="/icons/dasi-uri.png" alt="" width={56} height={56} />
      <div className="dasi-card-copy"><h3>{c.dasiTitle}</h3><p>{c.dasiLine}</p></div>
      <div className="store-links">
        <a href={url.appStore} target="_blank" rel="noopener noreferrer" aria-label={`${c.dasiTitle} App Store`}>App Store</a>
        <a href={url.play} target="_blank" rel="noopener noreferrer" aria-label={`${c.dasiTitle} Google Play`}>Google Play</a>
        <a href="/dasi-uri/index.html">{c.dasiWeb}</a>
        {locale === "ko" && <Link href="/games/dasi-uri">자세히 보기</Link>}
      </div>
    </article>
  );
}
