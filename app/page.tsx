import HomeHero from "@/components/HomeHero";
import HomeOutro from "@/components/HomeOutro";
import TitleFilm from "@/components/TitleFilm";
import WakppopSpotlight from "@/components/WakppopSpotlight";
import { SITE } from "@/lib/site";
import { appLd, gamePages, organizationLd } from "@/lib/gamePages";

const homeLd = { "@context": "https://schema.org", "@graph": [
  organizationLd,
  { "@type": "WebSite", "@id": "https://www.letpang.com/#website", name: SITE.name, alternateName: "렛팡 스튜디오", url: "https://www.letpang.com", inLanguage: "ko", publisher: { "@id": "https://www.letpang.com/#organization" } },
  { "@type": "ItemList", name: "렛팡 스튜디오 게임·앱", itemListElement: gamePages.map((page, i) => ({ "@type": "ListItem", position: i + 1, item: appLd(page) })) },
] };

export default function HomePage() {
  return (
    <div className="studio-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeLd).replace(/</g, "\\u003c") }} />
      <HomeHero locale="ko" />
      <WakppopSpotlight locale="ko" />
      <TitleFilm locale="ko" />
      <HomeOutro locale="ko" />
    </div>
  );
}
