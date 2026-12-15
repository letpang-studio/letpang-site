// app/games/hanja-explorer/privacy/page.tsx
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata = {
  alternates: { canonical: "/games/hanja-explorer/privacy", languages: { ko: "/games/hanja-explorer/privacy", en: "/en/games/hanja-explorer/privacy" } },
  title: `Privacy Policy - ${SITE.games.hanja.title}`,
  description: `Privacy Policy for ${SITE.games.hanja.title} mobile application.`,
};

export default function HanjaPrivacyPage() {
  const game = SITE.games.hanja;
  const effectiveDate = "2026-12-08";

  return (
    <div className="doc-page">
      <header className="page-header">
        <div className="page-icon">🔒</div>
        <h1 className="page-title"><span className="doc-ko">개인정보 처리방침</span><span className="doc-en">Privacy Policy</span></h1>
        <p className="page-subtitle"><span className="doc-ko">{game.titleKr} · 시행일 {effectiveDate}</span><span className="doc-en">{game.title} · Effective: {effectiveDate}</span></p>
      </header>

      <div className="content-card">
        <h2>Overview</h2>
        <p>
          <span className="lang-tag">EN</span>
          Letpang Studio (&quot;we&quot;) respects your privacy. This policy explains how information is handled in the &quot;{game.title}&quot; (the &quot;App&quot;) mobile application.
        </p>
        <p>
          <span className="lang-tag">KR</span>
          본 방침은 &apos;{game.titleKr}&apos;(이하 &apos;앱&apos;)에서의 개인정보 처리 방식을 설명합니다.
        </p>
      </div>

      <div className="content-card">
        <h2>Android 2.9.36: Age Check and Protected Learning</h2>
        <p><span className="lang-tag">EN</span> From Android version 2.9.36, the App asks for a birth year before enabling online services. The birth year is processed on the device and is not stored or sent to our servers. Only an adult/protected mode flag is stored locally. A conservative age check keeps users in protected mode unless adulthood can be established from the year. Unknown age also uses protected mode.</p>
        <p><span className="lang-tag">KR</span> Android 2.9.36부터 온라인 기능을 사용하기 전에 출생연도를 확인합니다. 출생연도는 기기에서만 처리하고 저장하거나 서버로 전송하지 않습니다. 기기에는 성인/보호 모드 구분만 저장합니다. 출생연도만으로 성인임을 확인하기 어려우면 보수적으로 보호 모드를 적용하며, 연령을 확인하지 못한 경우에도 보호 모드를 적용합니다.</p>
        <p><span className="lang-tag">EN</span> Protected mode serves child-directed, non-personalized ads with a General (G) content rating through Google AdMob. Child-directed treatment is configured before ad SDK initialization or loading so Google does not transmit the Android advertising ID for these requests. Protected mode does not initialize social sign-in, cloud sync, online rankings or in-app purchase services. Learning progress stays on the device. Adult mode may use these optional online services, including advertising ID for advertising where available. This Android-specific change does not describe the behavior of older releases or the iOS app.</p>
        <p><span className="lang-tag">KR</span> 보호 모드에서는 Google AdMob을 통해 아동 대상·비맞춤형·전체연령(G등급) 광고를 표시합니다. 광고 SDK 초기화 및 로드 전에 아동 대상 처리를 설정하여 Google이 해당 광고 요청에서 Android 광고 ID를 전송하지 않도록 합니다. 소셜 로그인, 클라우드 동기화, 온라인 순위, 앱 내 구매 서비스는 초기화하지 않습니다. 학습 기록은 기기에 보관됩니다. 성인 모드에서는 해당 온라인 기능을 선택하여 이용할 수 있으며, 광고에 사용 가능한 광고 ID를 이용할 수 있습니다. 이 변경은 Android에 해당하며 이전 버전이나 iOS 앱의 동작을 설명하는 것은 아닙니다.</p>
      </div>

      <div className="content-card">
        <h2>1. Information We Collect</h2>
        <p>
          <span className="lang-tag">EN</span>
          The App does not directly collect or store sensitive personal information. However, during use, device identifiers (AD ID) may be collected by the advertising platform.
        </p>
        <p>
          <span className="lang-tag">KR</span>
          본 앱은 사용자의 민감한 개인정보를 직접 수집하거나 저장하지 않습니다. 다만, 서비스 이용 과정에서 기기 식별자(AD ID)가 광고 플랫폼에 의해 수집될 수 있습니다.
        </p>
      </div>

      <div className="content-card">
        <h2>2. Advertising Platform (Google AdMob)</h2>
        <p>
          <span className="lang-tag">EN</span>
          The App displays advertisements through Google AdMob. Google may use your advertising ID to provide customized ads. This is subject to <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google&apos;s Privacy Policy</a>.
        </p>
        <p>
          <span className="lang-tag">KR</span>
          본 앱은 구글 애드몹(AdMob)을 통해 광고를 표시합니다. 구글은 맞춤형 광고 제공을 위해 사용자의 광고 ID를 활용할 수 있으며, 이에 대한 정책은 <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">구글 개인정보 보호정책</a>을 따릅니다.
        </p>
      </div>

      <div className="content-card">
        <h2>3. Children&apos;s Privacy Protective</h2>
        <p>
          <span className="lang-tag">EN</span>
          The App can be used by all ages, including children under 13. We do not intentionally collect or share children&apos;s personal information with others.
        </p>
        <p>
          <span className="lang-tag">KR</span>
          본 앱은 어린이(만 13세 미만)를 포함한 모든 연령층이 이용할 수 있습니다. 당사는 어린이의 개인정보를 고의로 수집하거나 타인과 공유하지 않습니다.
        </p>
      </div>

      <div className="content-card">
        <h2>4. Contact Us</h2>
        <p>
          <span className="lang-tag">EN</span>
          If you have any questions, please contact us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
        <p>
          <span className="lang-tag">KR</span>
          문의사항이 있으시면 아래 이메일로 연락주시기 바랍니다.<br />
          이메일: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 40 }}>
        <Link href={game.path} className="back-link" style={{ margin: 0 }}>
          <span>←</span> Back to Game Page
        </Link>
        <Link href="/" className="back-link" style={{ margin: 0 }}>
          <span>🏠</span> Home
        </Link>
      </div>
    </div>
  );
}
