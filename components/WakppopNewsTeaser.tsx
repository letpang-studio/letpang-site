import Link from "next/link";
import Image from "next/image";
import { newsLabels, newsPath, wakppopNews } from "@/lib/wakppop-news";
import type { WakppopLocale } from "@/lib/wakppop";
import styles from "./WakppopNews.module.css";
export default function WakppopNewsTeaser({locale="ko"}:{locale?:WakppopLocale}) {const t=newsLabels[locale];return <Link href={`https://waxball.letpang.com${newsPath(locale).replace("/games/wakppop", "")}`} className={styles.teaser}><div><p className={styles.eyebrow}>{t.name} · {wakppopNews[0].version}</p><strong>{wakppopNews[0][locale].title}</strong><span>{t.read}</span></div><Image src="/icons/wakppop.jpg" alt="" width={80} height={80}/></Link>}
