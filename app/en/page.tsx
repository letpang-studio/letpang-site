import HomeHero from "@/components/HomeHero";
import HomeOutro from "@/components/HomeOutro";
import TitleFilm from "@/components/TitleFilm";
import WakppopSpotlight from "@/components/WakppopSpotlight";
export const metadata = { alternates: { canonical: "/en", languages: { ko: "/", en: "/en", ja: "/ja", "x-default": "/en" } } };

export default function EnglishHome() {
  return <div className="studio-home">
    <HomeHero locale="en" />
    <WakppopSpotlight locale="en" />
    <TitleFilm locale="en" />
    <HomeOutro locale="en" />
  </div>;
}
