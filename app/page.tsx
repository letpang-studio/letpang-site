import DasiUriFeature from "@/components/DasiUriFeature";
import Image from "next/image";
import Link from "next/link";
import GameCard from "@/components/GameCard";
import HomeHero from "@/components/HomeHero";
import YounggwibangBanner from "@/components/YounggwibangBanner";
import { ArrowIcon, ClayIcon } from "@/components/StudioIcon";
import { SITE } from "@/lib/site";
import { appLd, gamePages, organizationLd } from "@/lib/gamePages";

const homeLd = { "@context": "https://schema.org", "@graph": [
  organizationLd,
  { "@type": "WebSite", "@id": "https://www.letpang.com/#website", name: SITE.name, alternateName: "렛팡 스튜디오", url: "https://www.letpang.com", inLanguage: "ko", publisher: { "@id": "https://www.letpang.com/#organization" } },
  { "@type": "ItemList", name: "렛팡 스튜디오 게임·앱", itemListElement: gamePages.map((page, i) => ({ "@type": "ListItem", position: i + 1, item: appLd(page) })) },
] };

const games = [SITE.games.hangulPop, SITE.games.japanesePop, SITE.games.hangulPopTravel, SITE.games.hanja, SITE.games.wakppop, SITE.games.gachaPop, SITE.games.colorSense, SITE.games.younggwibang];
export default function HomePage() {
  return (
    <div className="studio-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeLd).replace(/</g, "\\u003c") }} />
      <HomeHero locale="ko" />
      <DasiUriFeature />
      <div className="studio-strip" aria-label="렛팡이 만드는 즐거움">
        <div className="strip-item"><ClayIcon kind="book" /><div><span>LEARN A LITTLE</span><p>조금씩 배우고</p></div></div>
        <div className="strip-item"><ClayIcon kind="play" /><div><span>PLAY A LOT</span><p>마음껏 놀고</p></div></div>
        <div className="strip-item"><ClayIcon kind="heart" /><div><span>FEEL GOOD</span><p>기분 좋게 쉬어요</p></div></div>
      </div>
      <section className="portfolio-section" id="games" aria-labelledby="games-heading">
        <div className="section-heading"><div><p className="eyebrow">01 / OUR LITTLE WORLDS</p><h2 id="games-heading">취향대로 골라요.<br /><span>즐거움은 여러 가지니까.</span></h2></div><p className="section-note">배우고 싶은 날도, 쉬고 싶은 날도.<br />지금의 기분에 맞는 게임을 만나보세요.</p></div>
        <YounggwibangBanner />
        <div className="portfolio-grid">{games.map(game => <GameCard key={game.id} game={game} />)}
          {games.length % 2 === 1 && <article className="portfolio-card portfolio-empty" aria-label="출시 준비 중인 다음 게임">
            <span className="mystery-mark" aria-hidden="true">?</span>
            <div className="mystery-copy">
              <p className="eyebrow">NEXT LITTLE WORLD</p>
              <h3>다음 작은 세계를<br />빚고 있어요.</h3>
              <p>어떤 게임일지는 아직 비밀.<br />조금만 기다려 주세요!</p>
              <span className="coming-label"><span className="status-dot" /> COMING SOON</span>
            </div>
          </article>}
        </div>
      </section>
      <section className="studio-story" aria-labelledby="story-heading">
        <div className="story-intro"><p className="eyebrow">02 / THE WAY WE MAKE</p><h2 id="story-heading">작지만,<br />마음은 가득.</h2><Link href="/about" className="text-link">렛팡 이야기 더 보기 <span>↗</span></Link></div>
        <div className="story-values">
          <div><span className="value-number">01</span><h3>시작은 가볍게</h3><p>복잡한 설명 없이도 바로 즐길 수 있도록.<br />쉽게 시작하고, 자연스럽게 빠져들어요.</p></div>
          <div><span className="value-number">02</span><h3>배움도 놀이처럼</h3><p>한 글자, 한 단어, 한 번의 도전.<br />작은 성취가 쌓이는 경험을 만들어요.</p></div>
          <div><span className="value-number">03</span><h3>작은 디테일까지 다정하게</h3><p>색 하나, 소리 하나, 손끝의 반응까지.<br />다시 찾고 싶은 즐거움을 고민해요.</p></div>
        </div>
      </section>
      <section className="hello-section" aria-labelledby="hello-heading">
        <div className="hello-copy"><p className="eyebrow">GOOD THINGS START WITH A HELLO.</p><h2 id="hello-heading">함께 만들면<br />더 즐거울 거예요.</h2><p>게임에 대한 이야기, 새로운 아이디어, 협업 제안.<br />어떤 이야기든 편하게 들려주세요.</p><a className="button button-cream" href={`mailto:${SITE.email}`}><svg className="mail-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="4" stroke="currentColor" strokeWidth="1.7" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>hello@letpang.com <span className="button-arrow"><ArrowIcon diagonal /></span></a></div>
        <div className="hello-art" aria-hidden="true"><Image src="/art/studio-letter-v1.webp" alt="" width={1536} height={1024} sizes="(max-width: 760px) 80vw, 480px" /><span className="hello-note">A LITTLE HELLO.<br />A WHOLE LOT OF POSSIBILITIES.</span></div>
      </section>
    </div>
  );
}
