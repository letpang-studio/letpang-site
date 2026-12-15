import Link from "next/link";

export const metadata = {
  title: "왁뿌팝 계정 삭제",
  description: "왁뿌팝(Wakppop) 계정과 게임 기록을 삭제하거나 앱 밖에서 삭제를 요청할 수 있습니다.",
  alternates: { canonical: "/games/wakppop/delete-account" },
};

export default function WakppopAccountDeletionPage() {
  const deletionEmail = "mailto:hello@letpang.com?subject=Wakppop%20account%20deletion%20request";

  return (
    <div className="doc-page">
      <header className="page-header">
        <h1 className="page-title">왁뿌팝 계정 삭제</h1>
        <p className="page-subtitle">Wakppop account deletion · Letpang Studio</p>
      </header>

      <section className="content-card">
        <h2>앱 없이 삭제 요청하기</h2>
        <p>왁뿌팝 계정 삭제를 요청하려면 게임 닉네임과 로그인 방법(게스트, Google 또는 Apple)을 아래 이메일로 알려 주세요. 본인 확인과 처리 결과는 이메일로 안내합니다. 비밀번호나 인증번호는 보내지 마세요.</p>
        <p><a href={deletionEmail}><strong>이메일로 왁뿌팝 계정 삭제 요청</strong></a> · hello@letpang.com</p>
        <p>To request deletion without installing the app, email Letpang Studio with your Wakppop nickname and sign-in method (guest, Google or Apple). We’ll reply about verification and confirm when the request is processed. Never send passwords or verification codes.</p>
        <p><a href={deletionEmail}>Request Wakppop account deletion by email</a></p>
      </section>

      <section className="content-card">
        <h2>앱에서 직접 삭제하기</h2>
        <p>왁뿌팝에서 마이 → 계정 연결 · 기록 보관 → 계정 삭제를 선택해 주세요.</p>
        <p>In Wakppop, open My → Link account · Keep your progress → Delete account.</p>
      </section>

      <section className="content-card">
        <h2>삭제되는 데이터</h2>
        <p>왁뿌팝 계정, 닉네임, 수집품, 재화, 서버 랭킹 기록, 장난감 요청과 투표를 삭제합니다. 중복 지급과 부정 이용을 방지하기 위해 거래 확인 기록은 계정과 분리해서 보관합니다. Google·Apple 계정 자체와 스토어 거래 내역은 각 서비스에서 별도로 관리합니다.</p>
        <p>Deletion removes the Wakppop account, nickname, collection, balances, server ranking records, toy requests and votes. Purchase verification records remain detached from the account to prevent fraud and duplicate rewards. Google and Apple accounts and store transaction histories are managed by those services.</p>
        <p><Link href="/privacy">개인정보 처리방침 / Privacy Policy</Link></p>
      </section>
    </div>
  );
}
