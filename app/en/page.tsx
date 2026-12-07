import DasiUriCard from "@/components/DasiUriCard";
import HomeHero from "@/components/HomeHero";
import WakppopSpotlight from "@/components/WakppopSpotlight";
import Image from "next/image";
import { Mail } from "lucide-react";
import GameCard from "@/components/GameCard";
import { ArrowIcon } from "@/components/StudioIcon";
import { englishGames } from "@/lib/english-games";
import { SITE } from "@/lib/site";
export const metadata = { alternates: { canonical: "/en", languages: { ko: "/", en: "/en", ja: "/ja", "x-default": "/en" } } };

export default function EnglishHome() {
  return <div className="studio-home">
    <HomeHero locale="en" />
    <WakppopSpotlight locale="en" />
    <section className="portfolio-section" id="games" aria-labelledby="games-heading"><div className="section-heading"><div><p className="eyebrow">01 / OUR LITTLE WORLDS</p><h2 id="games-heading">Find your kind of fun.<br /><span>There’s more than one.</span></h2></div><p className="section-note">For days of discovery and moments of rest.<br />Pick a game to match your mood.</p></div><div className="portfolio-grid">{englishGames.map(game => <GameCard key={game.id} game={game} locale="en" />)}</div><DasiUriCard locale="en" /></section>
    <section className="hello-section" aria-labelledby="hello-heading"><div className="hello-copy"><p className="eyebrow">GOOD THINGS START WITH A HELLO.</p><h2 id="hello-heading">Good things happen<br />when we create together.</h2><p>A thought about our games, a new idea, a collaboration.<br />We’d love to hear your story.</p><a className="button button-cream" href={`mailto:${SITE.email}`}><Mail className="mail-icon" aria-hidden="true" />{SITE.email}<span className="button-arrow"><ArrowIcon diagonal /></span></a></div><div className="hello-art" aria-hidden="true"><Image src="/art/studio-letter-v1.webp" alt="" width={1536} height={1024} sizes="(max-width: 760px) 80vw, 480px" /><span className="hello-note">A LITTLE HELLO.<br />A WHOLE LOT OF POSSIBILITIES.</span></div></section>
  </div>;
}
