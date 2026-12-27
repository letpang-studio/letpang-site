import Link from "next/link";

export const metadata = { title: "개인정보 처리방침", alternates: { canonical: "/privacy", languages: { ko: "/privacy", en: "/en/privacy" } } };

export default function PrivacyPage() {
  const effectiveDate = "2026-12-25";

  return (
    <div className="doc-page">
      <header className="page-header">
        <div className="page-icon">🔒</div>
        <h1 className="page-title"><span className="doc-ko">개인정보 처리방침</span><span className="doc-en">Privacy Policy</span></h1>
        <p className="page-subtitle"><span className="doc-ko">Privacy Policy · 시행일 {effectiveDate}</span><span className="doc-en">개인정보 처리방침 · Effective: {effectiveDate}</span></p>
      </header>

      <div className="content-card">
        <h2>Overview</h2>
        <p><Link href="/games/wakppop/delete-account">왁뿌팝 계정 삭제 · Wakppop account deletion</Link></p>
        <p>
          <span className="lang-tag">EN</span>
          Letpang Studio (&quot;we&quot;) respects your privacy. This policy explains how we handle information when you use our website and mobile games/apps.
        </p>
        <p>
          <span className="lang-tag">KR</span>
          렛팡 스튜디오(&quot;회사&quot;)는 이용자의 개인정보를 소중히 보호합니다. 본 방침은 웹사이트 및 모바일 앱/게임 이용 시 정보 처리 방식을 설명합니다.
        </p>
      </div>

      <div className="content-card">
        <h2>1. Information We Collect</h2>
        <p>
          <span className="lang-tag">EN</span>
          We may collect minimal technical information (e.g., basic logs) to keep services secure and reliable. If an app uses analytics or ads, that will be disclosed inside the app or its store listing.
        </p>
        <p>
          <span className="lang-tag">KR</span>
          서비스 안정성과 보안을 위해 최소한의 기술 정보(예: 기본 로그)를 처리할 수 있습니다. 분석 도구/광고 SDK를 사용하는 앱의 경우, 앱 내부 또는 스토어 정보에 별도 고지합니다.
        </p>
      </div>

      <div className="content-card">
        <h2>2. How We Use Information</h2>
        <p>
          <span className="lang-tag">EN</span>
          We use information to:
        </p>
        <ul>
          <li>Provide and maintain the service</li>
          <li>Prevent abuse and ensure security</li>
          <li>Respond to support requests</li>
        </ul>
        <p style={{ marginTop: 16 }}>
          <span className="lang-tag">KR</span>
          정보 이용 목적:
        </p>
        <ul>
          <li>서비스 제공 및 유지</li>
          <li>오남용 방지</li>
          <li>고객 문의 대응</li>
        </ul>
      </div>

      <div className="content-card">
        <h2>3. Sharing</h2>
        <p>
          <span className="lang-tag">EN</span>
          We do not sell personal information. We may share information only when required by law, or with service providers that help operate the service (e.g., hosting), under appropriate safeguards.
        </p>
        <p>
          <span className="lang-tag">KR</span>
          회사는 개인정보를 판매하지 않습니다. 법령상 요구가 있거나, 호스팅 등 서비스 운영에 필요한 범위에서 수탁사와 공유할 수 있으며, 적절한 보호조치를 적용합니다.
        </p>
      </div>

      <div className="content-card">
        <h2>4. Data Retention</h2>
        <p>
          <span className="lang-tag">EN</span>
          We retain information only as long as needed for the purposes described above.
        </p>
        <p>
          <span className="lang-tag">KR</span>
          위 목적 달성에 필요한 기간 동안만 정보를 보관합니다.
        </p>
      </div>

      <div className="content-card" id="color-meow-usage">
        <h2>컬러냥 이용 통계와 오류 집계 · Color Meow Analytics and Error Reporting</h2>
        <p><span className="lang-tag">KR</span> 컬러냥 iOS·Android는 게임을 개선하고 오류를 해결하기 위해 운영체제, 앱 실행, 화면·방 이용 횟수와 머문 시간, 재방문 집계, 퍼즐·주문 등 플레이 결과, 광고 표시, 게임 코인 사용, 확인된 상품별 구매 횟수와 사전에 정의된 오류 유형을 Supabase에서 처리합니다. 통계는 일별 합계로 보관합니다. 이전 버전에서 이용 통계 또는 오류 보고를 거절한 선택은 해당 항목에 유지됩니다.</p>
        <p>이 집계에는 계정·기기 식별자, 닉네임, 복원 코드, 결제 정보나 영수증, 오류 원문을 포함하지 않습니다. 서비스 제공 과정에서 접속 IP와 같은 기술 로그는 별도로 처리될 수 있습니다. 이 집계는 맞춤 광고를 제공하는 데 사용하지 않습니다.</p>
        <p><span className="lang-tag">EN</span> Color Meow for iOS and Android uses Supabase to process operating system, app launches, screen and room visits and time spent, return-visit counts, gameplay outcomes such as puzzles and orders, ad impressions, in-game coin spending, confirmed purchase counts by product, and predefined error categories. We use these daily totals to improve the game and resolve errors. Prior choices to turn off usage statistics or error reporting remain in effect for those respective categories.</p>
        <p>These totals exclude account or device identifiers, nicknames, recovery codes, payment details or receipts, and raw error text. The infrastructure may process separate technical logs such as IP addresses while handling requests. We do not use these totals to personalize ads.</p>
      </div>

      <div className="content-card" id="gachapop-ideas">
        <h2>가챠팝 함께 만들어요 · GachaPop Ideas</h2>
        <p><span className="lang-tag">KR</span> 선택 기능입니다. 기기에 무작위 게시판 키를 만들고 서버에는 그 해시와 제안 내용, 언어, 처리 상태, 시각, 하트·신고·차단 기록을 저장합니다. 게시판 운영과 중복 방지에 쓰이며 지갑과 연결하지 않습니다. 승인된 제안과 하트 수만 공개합니다. 연락처나 개인정보를 적지 마세요. 내 제안에서 글을 삭제할 수 있으며 중복 방지 기록은 남습니다. 앱 삭제 시 해당 기기의 관리 키를 잃을 수 있습니다. Supabase에서 처리하며 게시판 운영 기간 동안 보관합니다. 삭제 문의는 hello@letpang.com으로 보내 주세요.</p>
        <p><span className="lang-tag">EN</span> Ideas is optional. Supabase stores a hashed random device key separate from your wallet, proposals, language, status, dates, hearts, reports and blocks for moderation and duplicate prevention while the board operates. Only approved posts and heart counts are public. Do not include personal details. You can remove text under My ideas. Duplicate prevention records remain. Uninstalling may remove your key. For deletion, contact hello@letpang.com.</p>
        <p><span className="lang-tag">JA</span> 提案機能は任意です。運営と重複防止のため、ウォレットとは別のランダムキーのハッシュ、提案内容、言語、状態、日時、ハート、通報、ブロックを運営期間中にSupabaseで保管します。承認済みの投稿とハート数のみ公開します。個人情報を書かないでください。自分の提案から本文を削除できます。重複防止記録は残ります。アプリ削除でキーを失う場合があります。削除のご相談は hello@letpang.com まで。</p>
      </div>

      <div className="content-card" id="gachapop-usage">
        <h2>가챠팝 선택적 이용 통계 · GachaPop Usage Statistics</h2>
        <p><span className="lang-tag">KR</span> 설정에서 동의한 경우에만 서비스 개선을 위해 날짜, 운영체제, 앱 버전과 빌드, 실험 그룹, 화면별 이용 시간, 재방문 및 기능별 이용 횟수, 광고·결제 금액과 통화를 Cloudflare에서 처리합니다. 검색 결과의 선택·미선택·결과 없음 횟수와 이모티콘 공유·재사용 횟수는 Supabase에서도 처리합니다. 검색어 처리를 안내하는 화면에서 새로 동의한 경우, 앱 사전에 없는 검색어를 찾았을 때 결과가 없거나 고르지 않으면 입력한 문구와 언어를 Cloudflare로 보내 날짜별 횟수와 함께 보관하고 새 이모티콘 제작에 참고합니다. 30자를 넘거나 이메일, 링크, 전화번호, 주소로 보이는 문구는 제외하지만 이름 등은 완전히 걸러지지 않을 수 있으니 검색창에 개인정보를 입력하지 마세요. 문구를 기기와 연결하지 않으므로 보낸 뒤에는 특정 이용자의 문구를 찾아 지울 수 없습니다. 이 통계는 90일 동안 보관하며 국외에서 처리될 수 있습니다. 접속 IP는 요청 제한에만 사용하며 집계에 저장하지 않습니다. 통계에 기기·지갑 식별자, 영수증, 이모티콘에 직접 쓴 문구는 포함하지 않습니다. 설정의 개인정보·광고 안내에서 언제든 공유를 중지할 수 있습니다.</p>
        <p><span className="lang-tag">EN</span> Only if you opt in, Cloudflare processes dates, OS, app version and build, test group, time per screen, repeat visits, feature counts and ad and purchase amounts and currencies to improve the app. Supabase also processes search outcome, sticker share and reuse counts. If you newly agree on a screen that explains search wording, and a search missing from the app’s dictionary finds nothing or ends without a pick, its wording and language are sent to Cloudflare and kept with daily counts to plan new stickers. Text over 30 characters or resembling emails, links, phone numbers or addresses is excluded, but names may not be fully filtered, so please do not search for personal details. Wording is not linked to a device, so we cannot find and delete a particular person’s searches after they are sent. These statistics are kept for 90 days and may be processed abroad. IP addresses are used for rate limiting and excluded from totals. No device or wallet IDs, receipts or messages written on stickers are sent for analytics. Turn sharing off anytime in Settings under Privacy and ads.</p>
        <p><span className="lang-tag">JA</span> 同意した場合のみ、サービス改善のため、日付、OS、アプリのバージョンとビルド番号、テストグループ、画面別の利用時間、再訪や機能の利用回数、広告・購入金額と通貨をCloudflareで処理します。検索結果の選択・未選択・該当なしの回数と、スタンプの共有・再利用の回数はSupabaseでも処理します。検索語の扱いを説明する画面で新たに同意した場合、アプリの辞書にない検索語で結果がない、または選ばなかったときは、入力した文字と言語をCloudflareに送り、日別の回数とともに保存して新しいスタンプ作りの参考にします。30文字を超えるものや、メールアドレス、リンク、電話番号、住所と思われるものは除外しますが、名前などは完全に除外できない場合があるため、個人情報を検索しないでください。端末とは結び付けないため、送信後に特定の方の検索語を探して削除することはできません。これらの統計は90日間保存し、国外で処理する場合があります。IPアドレスはリクエスト制限にのみ使用し、集計には保存しません。端末やウォレットのID、領収書、スタンプに書いた文言は統計に含みません。設定のプライバシー・広告案内からいつでも共有を停止できます。</p>
      </div>

      <div className="content-card" id="gachapop-wallet">
        <h2>가챠팝 루비 지갑 · GachaPop Ruby Wallet</h2>
        <p><span className="lang-tag">KR</span>
          루비 지갑은 선택 사항입니다. 지갑을 만들면 무작위 지갑 ID와 복구 코드를 발급합니다. 복구 코드는 기기에 저장하며, 서버는 인증 시 전달된 코드를 확인하고 해시값만 보관합니다. 코드를 다른 사람에게 알려주지 마세요. 앱을 지우거나 기기를 바꾸기 전에 별도로 보관하지 않으면 복구가 어려울 수 있습니다.
        </p>
        <p>잔액 복구, 구매 검증, 중복 지급 방지를 위해 지갑 ID, 거래 식별자의 해시, 상품, 지급·차감 수량, 교환한 친구, 처리 시각과 테스트 여부를 지갑 이용 기간 동안 보관합니다. 결제 시 무작위 ID를 Apple 또는 Google에 전달합니다. 서버는 Apple의 서명된 거래 또는 Google Play 구매 토큰을 검증하고 원본을 거래 내역에 저장하지 않습니다. 카드 정보는 수집하지 않습니다. 복구 범위는 잔액과 루비로 선택한 친구입니다.</p>
        <p>Cloudflare Workers와 D1에서 처리하며 국외에서 처리될 수 있습니다. 보안과 요청 제한을 위해 IP 주소를 일시적으로 처리합니다. 거래 확인과 지갑 삭제 문의는 hello@letpang.com으로 보내 주세요. 복구 코드는 보내지 마세요. 삭제 시 잔액과 복구 권한이 사라집니다. 법령에 따라 보관해야 하는 기록은 해당 기간 동안 보관합니다.</p>
        <p><span className="lang-tag">EN</span>
          The optional Ruby Wallet creates a random ID and a recovery code. The code is kept on your device and sent for authentication. Only its hash is stored on our server. Keep a separate private copy before uninstalling or switching devices. Without it you may lose access. Only your balance and friends selected with rubies are restored.
        </p>
        <p>For recovery, verification and duplicate prevention, we keep the wallet ID, hashed transaction references, products, amounts credited or spent, selected friends, times and test status while your wallet is active. The store receives your random ID. We verify signed Apple transactions or Google Play tokens without storing the originals in the ledger. We do not collect card details. Cloudflare Workers and D1 may process data abroad. IP addresses are used temporarily for security and rate limits. Contact hello@letpang.com for transaction support or deletion. Never send your code. Deleting a wallet removes its balance and recovery access. Records required by law are kept for the applicable period.</p>
        <p><span className="lang-tag">JA</span>
          ルビーウォレットの利用は任意です。ランダムなIDと復旧コードを発行します。コードは端末に保存し認証時に送信します。サーバーにはハッシュのみを保存します。機種変更やアプリ削除の前に他人に見られない場所に控えてください。コードがないと復旧できない場合があります。復旧対象は残高とルビーで選んだ仲間です。
        </p>
        <p>復旧、購入確認、重複付与防止のため、利用期間中はID、取引識別子のハッシュ、商品、増減数、選んだ仲間、処理日時とテスト区分を保存します。決済時にストアへランダムIDを送信します。Appleの署名済み取引またはGoogle Playの購入トークンを検証し、原本を台帳に保存しません。カード情報は取得しません。Cloudflare WorkersとD1で国外処理される場合があります。IPアドレスを安全管理とリクエスト制限に一時利用します。取引確認・削除のご相談はhello@letpang.comまで。コードは送らないでください。削除すると残高と復旧権限を失います。法定保存義務のある記録は所定の期間保存します。</p>
      </div>

      <div className="content-card" id="gachapop-invites">
        <h2>가챠팝 친구 초대 · GachaPop Invitations</h2>
        <p><span className="lang-tag">KR</span>
          친구 초대는 선택 사항입니다. 코드 발급이나 등록에 동의하면 무작위 참여 ID, 초대 코드와 연결 관계, 최초 뽑기의 처리 상태 및 보상 지급·수령 내역을 서버에 저장합니다. 보상을 지급하고 중복을 방지하기 위해서만 사용합니다. 참여 키는 기기에 보관하며 연락처, 카카오톡 계정, 대화 내용, 수집 목록은 수집하지 않습니다. 공유할 앱과 상대방은 직접 선택합니다.
        </p>
        <p>Cloudflare Workers 및 D1을 통해 처리하며 서버 위치에 따라 국외에서 처리될 수 있습니다. 통신 보안과 요청 제한을 위해 IP 주소가 일시적으로 처리됩니다. 미완료 초대는 7일, 그 밖의 참여 기록은 마지막 활동 후 1년이 지나면 일일 정리 시 삭제합니다. 설정 → 친구 초대 · 코드 입력 → 초대 기록 삭제에서 직접 삭제할 수 있습니다. 수집 기록은 그대로 유지됩니다. 상대방이 이미 받은 보상 기록은 유지되며 삭제 문의는 hello@letpang.com으로 보내 주세요.</p>
        <p><span className="lang-tag">EN</span>
          Invitations are optional. When you agree to issue or redeem a code, we store a random participant ID, referral code and link between participants, first pull status and reward receipts solely to deliver rewards and prevent duplicates. The access key stays on your device. We do not collect your contacts, KakaoTalk account, chats or collection. You choose the app and recipient for sharing.
        </p>
        <p>Cloudflare Workers and D1 may process this data abroad. IP addresses are temporarily processed for network security and request limits. Daily cleanup removes incomplete invitations after 7 days and other records after one year of inactivity. Delete your data in Settings → Invite or enter code → Delete invite data. Your collection and rewards already received by others are preserved. For help, email hello@letpang.com.</p>
        <p><span className="lang-tag">JA</span>
          友達招待は任意です。同意してコードを発行・登録すると、報酬付与と重複防止のため、ランダムな参加ID、招待コード・招待関係、初回ガチャの処理状況と報酬記録を保存します。鍵は端末に保存し、連絡先、カカオトークのアカウント、会話、コレクションは取得しません。Cloudflare WorkersとD1により国外で処理される場合があります。IPアドレスは通信保護と回数制限のため一時的に処理されます。未完了の招待は7日後、その他は最終利用から1年後に毎日の処理で削除します。設定 → 友達招待・コード入力 → 招待記録を削除で削除できます。コレクションや相手の受取済み報酬は残ります。
        </p>
      </div>

      <div className="content-card" id="wakppop-ios-analytics">
        <h2>5. Wakppop iOS · Analytics and Privacy Choices</h2>
        <p><span className="lang-tag">EN</span>
          Wakppop for iOS uses Google Analytics for Firebase to measure first app launches, sessions and usage, and installation advertising performance through the linked Google Ads account. Depending on SDK features and consent, data may include an app-instance identifier, device and app characteristics, approximate location derived from IP addresses, lifecycle, screen and session events, and in-app purchase or subscription metadata such as product and price. This integration does not send your in-game nickname or account ID to Firebase.
        </p>
        <p><span className="lang-tag">KR</span>
          iOS 왁뿌팝은 Google Analytics for Firebase로 최초 실행·세션·앱 이용과 연결된 Google Ads 계정의 설치 광고 성과를 측정합니다. SDK 기능과 동의 상태에 따라 앱 인스턴스 식별자, 기기·앱 정보, IP에서 추정한 대략적인 위치, 실행·화면·세션 정보 및 상품·가격 등 인앱 구매·구독 정보가 처리될 수 있습니다. 이번 연동 코드는 게임 닉네임이나 계정 ID를 Firebase에 전송하지 않습니다.
        </p>
        <p><span className="lang-tag">EN</span>
          Google AdMob provides advertising and may process advertising identifiers, ad interactions and technical diagnostics in accordance with applicable privacy choices. Where required, Google&apos;s consent form lets you choose advertising and analytics purposes. You can revisit it in the app under My → Settings → Ad privacy choices when that option is required for your region. Analytics remains disabled while its consent status is missing, unknown, unconfigured or denied. Withdrawing analytics consent stops subsequent Analytics collection; it does not automatically delete data already processed. Apple&apos;s tracking permission is separate, and declining it does not prevent playing the game.
        </p>
        <p><span className="lang-tag">KR</span>
          Google AdMob은 광고를 제공하며 해당 개인정보 선택에 따라 광고 식별자, 광고 이용 정보와 기술 진단 정보를 처리할 수 있습니다. 필요한 지역에서는 Google 동의 화면에서 광고·분석 목적을 선택합니다. 지역에 따라 제공되는 마이 → 설정 → 광고 개인정보 설정에서 다시 선택할 수 있습니다. 분석 동의 값이 없거나 미정·미설정·거부 상태이면 분석 수집을 끄며, 분석 동의를 철회하면 이후 분석 수집을 중단합니다. 철회가 이미 처리된 데이터의 자동 삭제를 의미하지는 않습니다. Apple 추적 권한은 별도이며 거부해도 게임을 이용할 수 있습니다.
        </p>
        <p><span className="lang-tag">EN</span>
          As checked on October 23, 2026, this Analytics property is configured to retain event-level data for 2 months and user-level data for 14 months, with the user-data retention period reset on new activity. These settings do not apply to most standard reports based on aggregated data.
        </p>
        <p><span className="lang-tag">KR</span>
          2026년 10월 23일 확인한 Analytics 속성의 보관 설정은 이벤트 수준 데이터 2개월, 사용자 수준 데이터 14개월이며 새 활동 시 사용자 데이터 보관 기간을 재설정합니다. 이 설정은 합산 데이터를 기반으로 하는 대부분의 표준 보고서에는 적용되지 않습니다.
        </p>
        <p><span className="lang-tag">EN</span>
          Google processes this information through its Analytics and advertising services. For details, see <a href="https://policies.google.com/privacy">Google&apos;s Privacy Policy</a> and <a href="https://firebase.google.com/support/privacy">Firebase privacy information</a>. Contact hello@letpang.com for access, deletion or other privacy requests; we will handle requests subject to applicable requirements and available service controls.
        </p>
        <p><span className="lang-tag">KR</span>
          Google의 분석·광고 서비스를 통해 위 정보가 처리됩니다. 자세한 내용은 <a href="https://policies.google.com/privacy?hl=ko">Google 개인정보처리방침</a>과 <a href="https://firebase.google.com/support/privacy?hl=ko">Firebase 개인정보 안내</a>에서 확인할 수 있습니다. 열람·삭제 등 개인정보 관련 요청은 hello@letpang.com으로 문의해 주세요. 관련 요건과 서비스에서 제공하는 제어 범위에 따라 처리합니다.
        </p>
      </div>


      <div className="content-card" id="moviepop">
        <h2>6. 영퀴방: 이모지 영화퀴즈 (Emoji Movie Quiz, formerly MoviePop / 구 영화팝) · Game Records, Ads and Purchases</h2>
        <p><span className="lang-tag">KR</span>
          영퀴방(구 영화팝)은 별도 이메일 가입 없이 Supabase 익명 계정을 자동 생성합니다. 서비스 제공과 순위 계산을 위해 익명 사용자 ID, 닉네임, 선택한 캐릭터, 플레이 날짜·영화 ID·사용한 힌트 수·오답 수·정답 여부, 점수·누적 점수·승리 및 플레이 횟수·연속 플레이 기록과 생성·갱신 시각을 저장합니다. 순위표에는 닉네임, 점수, 순위 및 오늘의 힌트 사용 수가 다른 이용자에게 표시됩니다. 닉네임에 실명이나 연락처를 넣지 마세요.
        </p>
        <p><span className="lang-tag">EN</span>
          Emoji Movie Quiz (formerly MoviePop) automatically creates a Supabase anonymous account without email registration. To operate the game and calculate rankings, we store an anonymous user ID, nickname, selected character, play date, movie ID, hint and wrong-answer counts, whether the puzzle was solved, scores, total scores, wins, play counts, streaks and creation/update timestamps. Leaderboards display your nickname, score, rank and daily hint count to other players. Please avoid personal details in nicknames.
        </p>
        <p><span className="lang-tag">KR</span>
          기기에는 로그인 세션, 게임 진행·플레이 통계, 닉네임·캐릭터·테마·언어 설정 및 광고 제거 상태를 저장합니다. Supabase는 익명 인증과 게임 기록 보관에 사용하며, 통신 과정에서 IP 주소 등 기술 로그가 처리될 수 있습니다. 계속 풀기 진행 및 화면 설정 등 기기에만 저장되는 정보는 자동으로 다른 기기에 동기화되지 않습니다.
        </p>
        <p><span className="lang-tag">EN</span>
          Your device stores the login session, game progress and statistics, nickname, character, theme, language preferences and ad-removal status. Supabase provides anonymous authentication and game-record storage; technical logs such as IP addresses may be processed during network requests. Device-only progress and preferences do not automatically sync across devices.
        </p>
        <p><span className="lang-tag">KR</span>
          Google AdMob으로 배너·전면 광고를 제공합니다. 광고 제공·성과 측정·부정 이용 방지를 위해 광고 및 기기 식별자, 광고 노출·클릭 등 상호작용, IP 기반 대략적인 위치, 기기·앱 정보 및 진단 정보가 처리될 수 있습니다. 광고 식별자 이용은 기기의 권한·개인정보 설정에 따르며, 필요한 경우 Google 동의 화면이 표시됩니다. iOS 설정의 개인정보 보호 및 보안 → 추적에서 앱의 추적 권한을 관리할 수 있습니다.
        </p>
        <p><span className="lang-tag">EN</span>
          Google AdMob serves banner and interstitial ads. Advertising and device identifiers, ad impressions and interactions, approximate location derived from IP addresses, device/app information and diagnostics may be processed for advertising, measurement and fraud prevention. Identifier access depends on device permissions and privacy settings; a Google consent form is shown when required. On iOS, tracking permissions can be managed under Settings → Privacy &amp; Security → Tracking.
        </p>
        <p><span className="lang-tag">KR</span>
          광고 제거는 일회성 앱 내 구입입니다. Apple App Store 또는 Google Play와 RevenueCat을 통해 구매·복원 및 이용 권한을 확인하며, RevenueCat 익명 앱 사용자 ID, 구매 상품·거래 내역·구매 시각·이용 권한과 기기·앱 관련 정보가 처리될 수 있습니다. 회사는 카드 번호 등 결제 수단의 전체 정보를 직접 수집하지 않습니다. 광고 제거가 활성화되면 앱의 배너·전면 광고 표시를 중단합니다.
        </p>
        <p><span className="lang-tag">EN</span>
          Ad removal is a one-time in-app purchase. Apple App Store or Google Play and RevenueCat process purchases, restoration and entitlement verification. This may involve a RevenueCat anonymous app user ID, product and transaction details, purchase timestamps, entitlements and device/app information. We do not directly collect full payment-card details. Activating ad removal stops banner and interstitial ad display in the app.
        </p>
        <p><span className="lang-tag">KR</span>
          게임 프로필과 순위 기록은 서비스 제공에 필요한 동안 보관합니다. 내 페이지의 기록 삭제 기능을 사용하면 서버의 게임 프로필·플레이 기록과 기기의 게임 기록을 삭제합니다. 테마·광고 제거 상태 등 일부 설정은 유지되며, Supabase 인증 계정 및 서비스 제공자의 로그·백업, 스토어와 RevenueCat의 구매 기록까지 모두 삭제하는 기능은 아닙니다. 이후 순위 기능을 이용하면 새 프로필이 생성될 수 있습니다. 익명 계정·구매 관련 정보의 열람·삭제 등 요청은 hello@letpang.com으로 문의해 주세요. 본인 확인에 필요한 최소 정보로 처리하며, 법령상 보관 의무 또는 구매 복원 등 필요한 범위의 기록은 해당 목적·기간 동안 보관될 수 있습니다.
        </p>
        <p><span className="lang-tag">EN</span>
          Game profiles and leaderboard records are retained while needed to provide the service. The record-deletion control on My Page deletes the server-side game profile and play records and clears local game records. Some settings, including theme and ad-removal status, remain. This control does not delete the Supabase authentication account, provider logs/backups or store/RevenueCat purchase records. Using rankings afterward may create a new profile. For access or deletion requests concerning anonymous accounts or purchase-related data, contact hello@letpang.com. We use the minimum information needed to verify requests. Records needed for legal obligations or purchase restoration may remain for those purposes and retention periods.
        </p>
        <p><span className="lang-tag">KR</span>
          광고 제거는 일회성 앱 내 구입입니다. Apple App Store 또는 Google Play가 결제를 처리하고, RevenueCat은 익명 앱 사용자 식별자, 구입 상품·거래·구입 시각과 영수증 또는 구매 토큰, 구매·복원·환불 및 이용 권한 상태를 처리하여 구입을 검증하고 광고 제거와 구입 복원을 제공합니다. RevenueCat의 구매 통계에도 사용됩니다. 앱은 카드 번호나 은행 계좌 정보를 직접 수집하지 않습니다.
        </p>
        <p><span className="lang-tag">EN</span>
          Ad removal is a one-time in-app purchase. Apple App Store or Google Play processes payment. RevenueCat processes an anonymous app user identifier, purchased products, transactions and dates, receipts or purchase tokens, purchase/restoration/refund and entitlement status to validate purchases, enable ad removal, restore purchases and provide purchase analytics. The app does not directly collect card or bank-account numbers.
        </p>
        <p><span className="lang-tag">KR</span>
          위 정보는 각 기능을 제공하는 Supabase, Google, RevenueCat 및 해당 앱 스토어에서 처리되며, 제공자의 서버 위치에 따라 국외에서 처리될 수 있습니다. 자세한 처리·보관 사항은
          {" "}<a href="https://supabase.com/privacy">Supabase 개인정보 처리방침</a>,{" "}
          <a href="https://policies.google.com/privacy?hl=ko">Google 개인정보 처리방침</a>,{" "}
          <a href="https://www.revenuecat.com/privacy/">RevenueCat 개인정보 처리방침</a>,{" "}
          <a href="https://www.apple.com/legal/privacy/">Apple 개인정보 처리방침</a>에서 확인할 수 있습니다.
        </p>
        <p><span className="lang-tag">EN</span>
          Supabase, Google, RevenueCat and the applicable app store process information for their respective features. Processing may occur outside your country depending on provider server locations. See the{" "}
          <a href="https://supabase.com/privacy">Supabase</a>,{" "}
          <a href="https://policies.google.com/privacy">Google</a>,{" "}
          <a href="https://www.revenuecat.com/privacy/">RevenueCat</a> and{" "}
          <a href="https://www.apple.com/legal/privacy/">Apple</a> privacy policies for details.
        </p>
      </div>

      <div className="content-card">
        <h2>7. Contact</h2>
        <p>
          <span className="lang-tag">EN</span>
          For privacy questions, contact{" "}
          <a href="mailto:hello@letpang.com">hello@letpang.com</a>.
        </p>
        <p>
          <span className="lang-tag">KR</span>
          개인정보 관련 문의:{" "}
          <a href="mailto:hello@letpang.com">hello@letpang.com</a>
        </p>
      </div>

      <Link href="/" className="back-link">
        <span>←</span>
        <span>Back to Home</span>
      </Link>
    </div>
  );
}
