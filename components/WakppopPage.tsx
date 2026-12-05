import {waxballSitePath} from "@/lib/waxball-site";
import WakppopNewsTeaser from "./WakppopNewsTeaser";
import Image from "next/image";
import Link from "next/link";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import { ArrowIcon, ClayIcon } from "./StudioIcon";
import { SITE } from "@/lib/site";
import { wakppopDescriptions, wakppopFaq, wakppopNames, wakppopPaths, wakppopStructuredData, type WakppopLocale } from "@/lib/wakppop";
import WakppopToyCatalog from "./WakppopToyCatalog";
import styles from "./WakppopPage.module.css";
import versionData from "@/app/version.json/data.json";

// 스토어 버전은 앱 버전 게이트(app/version.json/data.json)에서 읽어 와 항상 최신으로 표시합니다.
const wakppopVersion = versionData.apps.wakppop;
const versionLabel = (upper = false) => `iOS ${wakppopVersion.ios.latestVersion} · ${upper ? "ANDROID" : "Android"} ${wakppopVersion.android.latestVersion}`;

const media = "/screens/wakppop/";
const game = SITE.games.wakppop;

export default function WakppopPage({ locale }: { locale: WakppopLocale }) {
  const en = locale === "en";
  const base = en ? "/en" : "";
  const languageLinks = <div className={styles.languageLinks}>{Object.entries({ ko: "한국어", en: "English", ja: "日本語" }).map(([code, label]) => {
    const language = code as WakppopLocale;
    return <Link key={language} href={wakppopPaths[language]} hrefLang={language} lang={language} aria-current={language === locale ? "page" : undefined} className="text-link">{label}</Link>;
  })}</div>;
  const miniGames = en ? ["Wakppop Merge", "Wakppop Bubble", "Keycap Rhythm", "Wakppop Run", "Wakppop Fly", "Wakppop Sky", "Squishy Drag Merge", "Squishy Order Shop", "Pixel Drop", "Color Sort"] : ["왁뿌 머지", "왁뿌 버블", "키캡 리듬", "왁뿌 런", "왁뿌 플라이", "왁뿌 스카이", "말랑 드래그 머지", "말랑 주문소", "왁뿌 픽셀 드롭", "왁뿌 컬러 소트"];
  const downloadButtons = <div className={styles.actions}>
    <a href={en ? "https://apps.apple.com/us/app/id6755481318" : game.appStoreUrl} className="button button-dark" target="_blank" rel="noopener noreferrer" aria-label={en ? "Download Wakppop on the App Store" : "왁뿌팝 App Store에서 다운로드"}><FaApple className={styles.storeIcon} aria-hidden="true" />App Store<span className="button-arrow"><ArrowIcon diagonal /></span></a>
    <a href={game.playStoreUrl} className={`button ${styles.lightButton}`} target="_blank" rel="noopener noreferrer" aria-label={en ? "Get Wakppop on Google Play" : "왁뿌팝 Google Play에서 다운로드"}><FaGooglePlay className={styles.storeIcon} aria-hidden="true" />Google Play<span className="button-arrow"><ArrowIcon diagonal /></span></a>
  </div>;

  const screenshotGallery = <WakppopToyCatalog locale={locale} preview={12} moreHref={waxballSitePath(locale,"/toys")} />;
  // 커뮤니티는 waxball.letpang.com으로 모았습니다. 승인 관리는 /games/wakppop/requests 에서 그대로 합니다.
  const readMoreText = { ko: { title: "실물 장난감이 궁금하다면", links: [["/articles/safety-2026", "왁뿌볼과 말랑이, 2026년 안전 조사에서 나온 것들"], ["/articles/buying-checklist", "사기 전 포장에서 확인할 다섯 가지"], ["/articles", "읽을거리 전체 보기"]] }, en: { title: "Curious about the physical toys?", links: [["/articles/safety-2026", "What Korea's 2026 safety tests found"], ["/articles/buying-checklist", "Five things to check before you buy"], ["/articles", "All articles"]] }, ja: { title: "実物のおもちゃが気になったら", links: [["/articles/safety-2026", "2026年の安全調査でわかったこと"], ["/articles/buying-checklist", "買う前に確かめたい5つのこと"], ["/articles", "読み物をすべて見る"]] } }[locale]; const readMore = <nav className={styles.readMore} aria-label={readMoreText.title}><strong>{readMoreText.title}</strong>{readMoreText.links.map(([path, label]) => <a key={path} href={waxballSitePath(locale, path)}>{label} →</a>)}</nav>;
  const communityCard = <Link href={waxballSitePath(locale,"/community")} className={styles.glossaryCard}>
    <span className={styles.glossaryMark} aria-hidden="true">💬</span>
    <span className={styles.glossaryCopy}><span className={styles.glossaryEyebrow}>{en ? "COMMUNITY · POLLS · PHOTOS" : locale === "ja" ? "コミュニティ · 投票 · 写真" : "커뮤니티 · 투표 · 사진"}</span><strong>{en ? "Suggest the next toy, vote and share your collection." : locale === "ja" ? "次のおもちゃの提案、投票、コレクション自慢はこちら。" : "다음 장난감 제안, 투표, 내 컬렉션 자랑은 여기서 해요."}</strong></span>
    <span className={styles.glossaryCta}>{en ? "Go to community" : locale === "ja" ? "コミュニティへ" : "커뮤니티 가기"}<ArrowIcon diagonal /></span>
  </Link>;

  const glossaryCard = <Link href={waxballSitePath(locale,"/glossary")} className={styles.glossaryCard}>
    <span className={styles.glossaryMark} aria-hidden="true">Aa<span>{locale === "ja" ? "あいう" : en ? "ABC" : "가나다"}</span></span>
    <span className={styles.glossaryCopy}><span className={styles.glossaryEyebrow}>{en ? "THE TOY & ASMR DICTIONARY · 85 TERMS" : locale === "ja" ? "おもちゃ・ASMR辞典 · 85語" : "알수록 더 재미있는 · 85가지 용어"}</span><strong>{en ? "Squishy? Crunchy? Find out here." : locale === "ja" ? "スクイーズ？クランチ？用語を調べよう" : "말랑이? 크런치? 장난감·소리 용어사전"}</strong><span>{en ? "Explore textures, materials and ASMR words in our English glossary." : locale === "ja" ? "質感・素材・ASMRの言葉を日本語の用語辞典で紹介します。" : "왁뿌볼부터 버터 슬라임, 뽀각뽀각한 소리까지. 궁금했던 말들을 쉽게 찾아보세요."}</span></span>
    <span className={styles.glossaryCta}>{en ? "Open glossary" : locale === "ja" ? "辞典を見る" : "용어사전 둘러보기"}<ArrowIcon diagonal /></span>
  </Link>;

  const sectionNav = <nav className={styles.sectionNav} aria-label={en ? "Page sections" : locale === "ja" ? "ページ内メニュー" : "페이지 안내"}><a href="#wax-gallery-title">{en ? "Toys" : locale === "ja" ? "おもちゃ" : "장난감"}</a><Link href={waxballSitePath(locale,"/glossary")}>{en ? "Toy glossary" : locale === "ja" ? "用語辞典" : "장난감·소리 사전"}</Link><a href="#community">{en ? "Stories & requests" : locale === "ja" ? "お知らせ・リクエスト" : "소식·장난감 요청"}</a></nav>;

  if (locale === "ja") return <div className={styles.page} lang="ja">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(wakppopStructuredData(locale)).replace(/</g, "\\u003c") }} />
    <nav className={styles.breadcrumb} aria-label="パンくずリスト"><Link href="/ja">Letpang Studio</Link><span aria-hidden="true">/</span><span>{wakppopNames.ja}</span></nav>
    <section className={styles.hero}>
      <div className={styles.heroCopy}>
        <p className="eyebrow"><span className="status-dot" />{versionLabel()}</p>
        <div className={styles.appIdentity}><Image src={game.iconUrl} alt="" width={52} height={52} priority /><p>ワップポップ<span>BY LETPANG STUDIO</span></p></div>
        <h1>スクイーズゲーム、<br /><span>ワップポップ</span></h1>
        <p className={styles.lead}>{wakppopDescriptions.ja}</p>
        <div className={styles.actions}>
          <a href="https://apps.apple.com/jp/app/id6755481318" className="button button-dark"><FaApple className={styles.storeIcon} aria-hidden="true" />App Store</a>
          <a href={`${game.playStoreUrl}&hl=ja`} className={`button ${styles.lightButton}`}><FaGooglePlay className={styles.storeIcon} aria-hidden="true" />Google Play</a>
        </div>
        {languageLinks}
        <p className={styles.fineprint}>無料ダウンロード · 広告と任意のアプリ内課金あり</p>
      </div>
      <figure className={styles.heroArt}>
        <div className={styles.screenPair}><Image className={styles.phoneLeft} src={`${media}ice.webp`} alt="氷の形のスクイーズ" width={480} height={854} priority /><Image className={styles.phoneRight} src={`${media}slime.webp`} alt="スライムを伸ばすプレイ画面" width={480} height={854} priority /></div>
        <figcaption>実際のプレイ画面</figcaption>
      </figure>
    </section>
    <section className={styles.intro}><h2>パリッ、ぷにっ、トントン。</h2><p>ワックスボールの殻を割ったり、スライムを指で伸ばしたり。食べ物の形をしたキーキャップをタップして音を楽しめます。デザートを合体させるゲームや、ウサギのジャンプなど、さまざまなミニゲームもあります。</p></section>
    <WakppopNewsTeaser locale={locale} />
    {glossaryCard}
    {sectionNav}
    {screenshotGallery}
    <div className={styles.gameList}><p>ミニゲームの紹介</p><ul>{["ワップマージ", "ワップバブル", "キーキャップリズム", "ワップラン", "ワップフライ", "ワップスカイ", "スクイーズドラッグマージ", "スクイーズ注文ショップ", "ピクセルドロップ", "カラーソート"].map(name => <li key={name}>{name}</li>)}</ul></div>
    <section className={styles.watch}><div><h2>実際のプレイを動画で見る</h2><p>ワックスボールやスクイーズ、スライムの遊び方を確認できます。</p></div><div className={styles.videoLinks}><a href="https://youtu.be/FUXaZHbbfpU" target="_blank" rel="noopener noreferrer"><span>YOUTUBE · ASMR</span><strong>アプリの音を聴く</strong><ArrowIcon diagonal /></a></div></section>
    {communityCard}
    <section className={styles.faq}><h2>よくある質問</h2><div className="support-faq">{wakppopFaq.ja.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>{readMore}</section>
    <div className={styles.bottomLinks}><Link href="/#games" className="text-link">レットパンスタジオのゲーム</Link><Link href="/en/privacy" className="text-link">プライバシーポリシー（英語）</Link><Link href="/en/support" className="text-link">サポート（英語）</Link></div>
  </div>;

  return <div className={styles.page} lang={locale}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(wakppopStructuredData(locale)).replace(/</g, "\\u003c") }} />
    <nav className={styles.breadcrumb} aria-label={en ? "Breadcrumb" : "현재 위치"}><Link href={base || "/"}>Letpang Studio</Link><span aria-hidden="true">/</span><span>{en ? "Wakppop" : "왁뿌팝"}</span></nav>

    <section className={styles.hero} aria-labelledby="wakppop-title">
      <div className={styles.heroCopy}>
        <p className="eyebrow"><span className="status-dot" /> {versionLabel(en)}</p>
        <div className={styles.appIdentity}><Image src={game.iconUrl} alt="" width={52} height={52} priority /><p>{en ? "Wakppop" : "왁뿌팝"}<span>BY LETPANG STUDIO</span></p></div>
        <h1 id="wakppop-title">{en ? <>Wax ball ASMR.<br /><span>Squish, stretch &amp; play.</span></> : <>왁뿌볼 게임, 왁뿌팝.<br /><span>깨고, 누르고,<br />소리로 즐겨요.</span></>}</h1>
        <p className={styles.lead}>{en ? "Crack wax balls, squeeze squishies, stretch slime, and tap keycaps. A little touch, a sound you love." : "바삭한 왁뿌볼, 말랑한 장난감, 쭉 늘어나는 슬라임. 마음에 드는 모양과 소리부터 골라보세요."}</p>

        {downloadButtons}{languageLinks}<p className={styles.fineprint}>{en ? "Check your store for update availability. Free download with ads and optional in-app purchases." : "업데이트 제공 여부는 스토어에서 확인해 주세요. 무료 다운로드 · 광고 및 선택형 인앱 구매 포함"}</p>
      </div>
      <figure className={styles.heroArt}>
        <span className={styles.heroWord} aria-hidden="true">squish!</span>
        <div className={styles.screenPair}><Image className={styles.phoneLeft} src={`${media}collection-260-${locale}.webp`} alt={en ? "The expanded toy collection in Wakppop" : "왁뿌팝에서 장난감을 고르는 도감 화면"} width={480} height={853} priority sizes="(max-width: 600px) 35vw, 220px" /><Image className={styles.phoneRight} src={`${media}orders-260-${locale}.webp`} alt={en ? "Matching squishies to fill orders in the Squishy Order Shop" : "말랑이를 합쳐 손님 주문을 완성하는 말랑 주문소 화면"} width={480} height={853} priority sizes="(max-width: 600px) 35vw, 220px" /></div>
        <figcaption><span className="status-dot" />{en ? "IN THE APP · TOY COLLECTION & ORDER SHOP" : "앱 화면 · 장난감 도감과 말랑 주문소"}</figcaption>
      </figure>
    </section>

    <section className={styles.intro} aria-labelledby="what-is-wakppop"><div><p className="eyebrow">HELLO, WAKPPOP</p><h2 id="what-is-wakppop">{en ? <>What is <br />Wakppop?</> : <>왁뿌팝은 <br />어떤 앱인가요?</>}</h2></div><div><p>{en ? "Wakppop is a mobile ASMR playground by Letpang Studio. Choose a toy, enjoy its touch and sound, then try a mini-game." : "왁뿌팝은 렛팡 스튜디오의 모바일 ASMR 놀이터예요. 마음에 드는 장난감을 만지고 소리를 즐기다가, 미니게임으로 기분을 바꿔보세요."}</p><dl className={styles.facts}><div><dt>{en ? "TOYS" : "장난감 놀이"}</dt><dd>{en ? "220 toys across 4 categories" : "4가지 카테고리 · 220종"}</dd></div><div><dt>{en ? "MINI-GAMES" : "한 판씩 골라요"}</dt><dd>{en ? "10 mini-games on Android" : "Android 미니게임 10종"}</dd></div><div><dt>{en ? "PLATFORMS" : "만날 수 있어요"}</dt><dd>iOS + Android</dd></div></dl></div></section>

    <WakppopNewsTeaser locale={locale} />
    {glossaryCard}
    {sectionNav}
    {screenshotGallery}
    <section aria-labelledby="game-heading"><div className="section-heading"><div><p className="eyebrow">01 / MINI-GAMES</p><h2 id="game-heading" className={styles.sectionTitle}>{en ? <>A change of pace.<br /><span>One more little round.</span></> : <>만지다가, 한 판 더.<br /><span>놀이를 바꿔도 즐거워요.</span></>}</h2></div><ClayIcon kind="play" /></div><div className={styles.games}><article className={styles.merge}><Image src={`${media}merge.webp`} alt={en ? "Real dessert merge gameplay" : "디저트를 쏘고 합치는 왁뿌 머지 실제 플레이"} width={480} height={854} sizes="(max-width: 600px) 34vw, 170px" /><div><p className="eyebrow">SHOOT & MERGE</p><h3>{en ? "A sweet little match." : "같은 디저트끼리, 합체!"}</h3><p>{en ? "Aim, shoot, and merge matching desserts in Wakppop Merge. Where will your next one land?" : "같은 디저트를 쏘고 합치는 왁뿌 머지. 다음 디저트를 어디로 보낼지 골라보세요."}</p><a className="text-link" href="https://clip.naver.com/@letpang_studio" target="_blank" rel="noopener noreferrer">{en ? "Watch gameplay" : "실제 플레이 보기"}<ArrowIcon diagonal /></a></div></article><article className={styles.rabbit}><Image src={`${media}rabbit.webp`} alt={en ? "Real rabbit run gameplay" : "토끼가 별을 모으며 뛰는 왁뿌 런 실제 플레이"} width={480} height={854} sizes="(max-width: 600px) 34vw, 170px" /><div><p className="eyebrow">TAP & JUMP</p><h3>{en ? "Hop along, little rabbit." : "톡 두 번이면, 이단 점프!"}</h3><p>{en ? "Collect stars and jump between platforms in Wakppop Run. Tap once to jump, then again for a double jump." : "별을 모으며 발판 사이를 폴짝. 왁뿌 런에서 한 번 누르면 점프, 한 번 더 누르면 이단 점프예요."}</p><a className="text-link" href="https://clip.naver.com/@letpang_studio" target="_blank" rel="noopener noreferrer">{en ? "Watch gameplay" : "실제 플레이 보기"}<ArrowIcon diagonal /></a></div></article></div><div className={styles.gameList}><p>{en ? "Explore the mini-games" : "이런 미니게임을 즐길 수 있어요"}</p><ul>{miniGames.map(name => <li key={name}>{name}</li>)}</ul></div><p className={styles.collectionNote}>{en ? "There is more to discover: collect marbles, decorate, earn achievements, and see your game rankings." : "구슬을 모아 도감에서 확인하고 꾸며보세요. 업적과 게임별 랭킹에서도 나만의 기록을 남길 수 있어요."}</p></section>

    <section className={styles.watch} aria-labelledby="watch-heading"><div><p className="eyebrow">02 / WATCH FIRST</p><h2 id="watch-heading">{en ? "See how it feels." : "어떤 느낌인지, 먼저 보세요."}</h2><p>{en ? "Choose a quick gameplay clip or settle in for app sounds without background music." : "짧은 플레이부터, 배경음악 없이 앱 소리만 담은 긴 영상까지."}</p></div><div className={styles.videoLinks}><a href="https://naver.me/GxrGiX9P" target="_blank" rel="noopener noreferrer"><span>NAVER CLIP · 20s</span><strong>{en ? "Ice, slime & pudding" : "얼음 말랑이·슬라임·푸딩"}</strong><ArrowIcon diagonal /></a><a href="https://youtu.be/FUXaZHbbfpU" target="_blank" rel="noopener noreferrer"><span>YOUTUBE · 12min ASMR</span><strong>{en ? "Just the sounds of play" : "말없이, 앱 소리만"}</strong><ArrowIcon diagonal /></a></div></section>

    {communityCard}
    <section className={styles.faq} aria-labelledby="faq-heading"><div><p className="eyebrow">BEFORE YOU PLAY</p><h2 id="faq-heading">{en ? <>A few things <br />you might wonder.</> : <>궁금한 점을 <br />먼저 확인하세요.</>}</h2><p>{en ? "Clear answers from Letpang Studio." : "렛팡이 직접 안내해 드려요."}</p></div><div className="support-faq">{wakppopFaq[locale].map(({q,a}) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>{readMore}</section>

    <aside className={styles.purchaseNote}><h3>{en ? "Ads and optional purchases" : "광고와 선택형 구매 안내"}</h3><p>{en ? "Banner ads and interstitial ads may appear between game screens. Interstitials are not shown during gameplay. Rewarded ads for extra coins and rubies are optional. Permanent ad removal removes banners and regular interstitials; rewarded ads remain available. Non-consumable purchases support restoration. Pack probabilities are shown in the app." : "하단 배너와 게임 사이 화면 전환에 광고가 표시될 수 있으며, 게임 플레이 중에는 전면 광고를 표시하지 않습니다. 추가 코인·루비 보상 광고는 선택해서 시청합니다. 광고 영구 제거는 배너와 일반 전면 광고를 제거하며, 선택형 보상 광고는 계속 이용할 수 있습니다. 비소모성 구매는 복원을 지원하고, 팩별 획득 확률은 앱에서 확인할 수 있습니다."}</p><p className={styles.caption}>{en ? "Based on public store descriptions checked on October 24, 2026. Features and terms may change with updates. Check your store for current information." : "2026년 10월 24일 공개 스토어 설명 기준입니다. 기능과 이용 조건은 업데이트에 따라 바뀔 수 있으니 스토어의 최신 안내를 확인해 주세요."}</p></aside>

    <section className={styles.download} aria-labelledby="download-heading"><Image src={game.iconUrl} alt="" width={82} height={82} sizes="82px" /><p className="eyebrow">YOUR NEXT LITTLE HAPPY MOMENT.</p><h2 id="download-heading">{en ? "A little play, your way." : "오늘의 놀이는, 왁뿌팝에서."}</h2><p>{en ? "Find Wakppop on the App Store and Google Play." : "앱스토어·구글플레이에서 ‘왁뿌팝’을 검색해도 찾을 수 있어요."}</p>{downloadButtons}<p className={styles.fineprint}>{en ? "Free download · Ads & optional in-app purchases" : "무료 다운로드 · 광고 및 선택형 인앱 구매 포함"}</p></section>
    <div className={styles.bottomLinks}><Link href={`${base}/#games`} className="text-link">← {en ? "All our games" : "렛팡의 다른 게임"}</Link><Link href={`${base}/privacy`} className="text-link">{en ? "Privacy policy" : "개인정보 처리방침"}</Link><Link href={`${base}/support`} className="text-link">{en ? "Support" : "고객지원"}</Link></div>
  </div>;
}
