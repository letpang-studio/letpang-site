"use client";

import Image from "next/image";
import { useState } from "react";
import toys from "@/lib/wakppop-toys.json";
import styles from "./WakppopToyCatalog.module.css";

const copy = {
  ko: { title: "오늘은 어떤 장난감이 좋아요?", description: "깨고, 누르고, 늘리고, 톡톡. 네 가지 놀이를 한곳에서 골라보세요.", categories: ["전체", "왁뿌볼", "말랑이", "슬라임", "키캡"], note: "앱 속 장난감 220종 가운데 대표 아트를 모았어요. 슬라임 카드는 질감을 보여주며, 실제 움직임과 화면은 앱에서 만날 수 있어요.", count: "개의 아트", texture: "질감", search: "이름으로 찾기", empty: "다른 이름으로 찾아보세요." },
  en: { title: "Find your little favorite", description: "Shimmering wax balls, soft squishies and tiny food keys. Explore the colors and shapes in our toy collection.", categories: ["All", "Wax balls", "Squishies", "Slime", "Keycaps"], note: "A selection of original artwork from the 220 toys in the app. Slime cards show material textures; discover the movement and gameplay in Wakppop.", count: "artworks", texture: "Texture", search: "Search toys", empty: "Try another name." },
  ja: { title: "お気に入りのおもちゃを見つけよう", description: "きらめくワックスボール、ふわふわのスクイーズ、小さなキーキャップ。色や形をゆっくり見てみよう。", categories: ["すべて", "ワックスボール", "スクイーズ", "スライム", "キーキャップ"], note: "アプリの220種類のおもちゃから代表的なアートを集めました。スライムは質感の画像です。動きや遊び方はアプリで楽しめます。", count: "点のアート", texture: "質感", search: "名前で検索", empty: "別の名前で検索してください。" },
};
const categories = ["all", "wax", "squishy", "slime", "keycap"];
export default function WakppopToyCatalog({ locale, preview, moreHref }: { locale: "ko" | "en" | "ja"; preview?: number; moreHref?: string }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const text = copy[locale];
  const playNotes = {
    ko: ["돌려 보고 꾹 눌러, 바삭하게 껍질 깨기", "꾹 누르면 납작, 놓으면 다시 폭신하게", "두 손가락으로 쭉 늘리고 모으기", "음식 모양 키를 톡톡, 나만의 리듬으로"],
    en: ["Turn, press and crack the shell", "Squeeze, release and watch it spring back", "Stretch and gather with two fingers", "Tap tiny food keys to your own rhythm"],
    ja: ["回して押して、殻をパリッ", "押して離すと、ぷにっと戻る", "2本の指で伸ばして集める", "食べ物のキーをリズムよくタップ"],
  }[locale];
  const visible = toys.filter(toy => (category === "all" || toy.category === category) && `${toy.name} ${toy.english} ${toy.japanese}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <section className={styles.catalog} aria-labelledby="wax-gallery-title">
    <div className={styles.heading}><div><p className={styles.eyebrow}>THE TOY COLLECTION</p><h2 id="wax-gallery-title">{text.title}</h2><p>{text.description}</p></div><span className={styles.total}>{toys.length}<small>{text.count}</small></span></div>
    <dl className={styles.playNotes}>{playNotes.map((note, i) => <div key={note}><dt>{text.categories[i + 1]}</dt><dd>{note}</dd></div>)}</dl>
    <div className={styles.toolbar}><div className={styles.filters} aria-label={locale === "ko" ? "장난감 종류" : "Toy categories"}>{categories.map((key, i) => <button key={key} type="button" aria-pressed={category === key} onClick={() => setCategory(key)}>{text.categories[i]} <span>{key === "all" ? toys.length : toys.filter(t => t.category === key).length}</span></button>)}</div><input type="search" aria-label={text.search} placeholder={text.search} value={query} onChange={e => setQuery(e.target.value)} /></div>
    <p className={styles.result} role="status">{visible.length} {text.count}</p>
    <div className={styles.grid}>{(preview ? visible.slice(0, preview) : visible).map((toy) => <figure key={toy.image} className={`${styles.card} ${styles[toy.category]}`}><div className={styles.visual}><Image src={toy.image} alt={locale === "ja" ? toy.japanese : locale === "en" ? toy.english : toy.name} width={320} height={320} sizes="(max-width: 600px) 44vw, (max-width: 1000px) 28vw, 200px" className={toy.category === "slime" ? styles.texture : toy.presentation === "clean-round" ? styles.cleanRound : undefined} />{toy.category === "slime" && <span className={styles.badge}>{text.texture}</span>}</div><figcaption><small>{text.categories[categories.indexOf(toy.category)]}</small><strong>{locale === "ja" ? toy.japanese : locale === "en" ? toy.english : toy.name}</strong></figcaption></figure>)}</div>
    {visible.length === 0 && <p className={styles.empty}>{text.empty}</p>}
    {preview && moreHref ? <p className={styles.result}><a href={moreHref} className="text-link">{locale === "ko" ? "전체 장난감 도감 보기 →" : locale === "ja" ? "おもちゃ図鑑をすべて見る →" : "See the full toy gallery →"}</a></p> : null}
    <p className={styles.note}>{text.note}</p>
  </section>;
}
