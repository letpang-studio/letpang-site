import type { WakppopLocale } from "./wakppop";
export const newsPath = (locale: WakppopLocale) => `${locale === "ko" ? "" : `/${locale}`}/games/wakppop/news`;
export const wakppopNews = [{
  slug: "2-6-22-sound-update", date: "2026-12-11", version: "2.6.22",
  ko: { title: "첫 터치부터 또렷하게. 왁뿌팝 2.6.22", summary: "소리는 바로 나고, 말랑이·슬라임에도 소리가 생겼어요. 일본어 상점과 새 로고도 함께예요.", intro: "2.6.10 이후 쌓인 업데이트를 한곳에 모았어요. 왁뿌팝 2.6.22를 App Store와 Google Play에서 만나보세요.", sections: [
    { title: "첫 터치부터 바로 들리는 소리", body: "앱을 처음 켜거나 다시 돌아왔을 때 왁뿌볼 소리가 나지 않던 문제를 고쳤어요. 반복해서 놀거나 장난감을 바꿀 때의 소리 처리도 정리해, 오래 놀아도 가볍게 즐길 수 있어요." },
    { title: "말랑이·슬라임에도 소리가", body: "말랑이와 슬라임 소리를 새로 넣고, 왁뿌볼에는 새 동작 소리를 더했어요. 깨진 조각의 가장자리를 부드럽게 다듬고 두쫀쿠 속 색감도 개선했어요." },
    { title: "여러분이 요청한 장난감", body: "요청 게시판에 남겨 주신 아이디어로 장난감을 새로 단장했어요. 투표에는 마감일이 표시되어, 언제까지 참여할 수 있는지 한눈에 볼 수 있어요." },
    { title: "새 로고와 일본어 지원", body: "왁뿌팝이 새 로고로 바뀌었어요. 일본어 상점과 요청 게시판, 안내 문구를 더했고 계정 연결·삭제 기능도 추가했어요. 키캡 리듬 게임이 멈추던 문제와 장난감 로딩도 개선했어요." },
    { title: "다음에는 어떤 장난감이 좋을까요?", body: "원하는 왁뿌볼·말랑이·슬라임·키캡이 있다면 요청 게시판에 남겨주세요. 모양이나 색만 알려주셔도 좋아요. 닉네임으로 작성할 수 있고, 글은 관리자 승인 후 공개됩니다." }
  ] },
  en: { title: "Crisp from the very first tap. Wakppop 2.6.22", summary: "Sound plays right away, squishies and slimes have their own sounds, and there's a Japanese shop and a new logo.", intro: "Here is everything we've added since 2.6.10. Wakppop 2.6.22 is available on the App Store and Google Play.", sections: [
    { title: "Sound from the very first tap", body: "We fixed wax balls staying silent when you first open the app or come back to it. Sound handling for repeated play and toy switching is cleaner too, so long sessions stay light." },
    { title: "Squishies and slimes now have sound", body: "Squishies and slimes have new sounds, and wax balls have new action sounds. We also softened the edges of broken pieces and improved the filling colors of the Chewy Chocolate Cookie." },
    { title: "Toys you asked for", body: "We refreshed toys based on ideas from the request board. Polls now show a closing date, so you can see how long you have to vote." },
    { title: "A new logo and Japanese support", body: "Wakppop has a new logo. We added a Japanese shop, request board and guidance text, plus account linking and deletion. We also fixed the keycap rhythm game stalling and improved toy loading." },
    { title: "What toy should come next?", body: "Tell us on the request board which wax ball, squishy, slime or keycap you'd like. Even just a shape or a color helps. You can post under a nickname, and posts appear after moderator approval." }
  ] },
  ja: { title: "最初のタップから、くっきり。ワップポップ2.6.22", summary: "音がすぐ鳴るようになり、スクイーズとスライムにも音が付きました。日本語ショップと新しいロゴも。", intro: "2.6.10以降のアップデートをまとめました。ワップポップ2.6.22をApp StoreとGoogle Playでお楽しみください。", sections: [
    { title: "最初のタップから音が鳴ります", body: "アプリを初めて開いたときや戻ってきたときに、ワックスボールの音が鳴らない問題を直しました。繰り返し遊ぶときやおもちゃを切り替えるときの音の処理も整え、長く遊んでも軽やかです。" },
    { title: "スクイーズとスライムにも音を", body: "スクイーズとスライムの音を新しく追加し、ワックスボールには新しい動作音を加えました。割れたかけらのふちをなめらかにし、もちもちチョコクッキーの中の色合いも改善しました。" },
    { title: "みなさんのリクエストから", body: "リクエスト掲示板のアイデアをもとに、おもちゃをリニューアルしました。投票には締め切り日が表示され、いつまで参加できるかひと目で分かります。" },
    { title: "新しいロゴと日本語対応", body: "ワップポップのロゴが新しくなりました。日本語のショップとリクエスト掲示板、案内文を追加し、アカウント連携・削除にも対応しました。キーキャップのリズムゲームが止まる問題と、おもちゃの読み込みも改善しました。" },
    { title: "次はどんなおもちゃがいいですか？", body: "遊んでみたいワックスボール・スクイーズ・スライム・キーキャップがあれば、リクエスト掲示板で教えてください。形や色だけでも大歓迎です。ニックネームで投稿でき、管理者の承認後に公開されます。" }
  ] }
},
{
  slug: "2-6-10-collection-update", date: "2026-12-04", version: "2.6.10",
  ko: { title: "모으는 즐거움은 더 편하게. 왁뿌팝 2.6.10", summary: "장난감 보관함부터 내 게임 순위까지, 자주 쓰는 화면을 다듬었어요.", intro: "좋아하는 장난감을 찾고, 모으고, 다시 꺼내는 시간이 조금 더 편해졌어요. 왁뿌팝 2.6.10을 App Store와 Google Play에서 만나보세요.", sections: [
    { title: "내 장난감을 더 쉽게 찾아요", body: "왁뿌볼·말랑이·키캡 수집과 보관함을 새롭게 정리했어요. 컬렉션 아래쪽으로 이동하는 스크롤과 뽑기 버튼 접근도 개선해, 장난감을 살펴보는 흐름을 다듬었어요." },
    { title: "내 게임 순위는 한눈에", body: "마이페이지의 내 게임 순위를 접고 펼치는 세로 목록으로 바꿨어요. 랭킹 이미지 크기와 명예의 전당 배치도 정리했어요." },
    { title: "작은 부분도 가볍게", body: "대표 장난감 받침대를 정리하고 앱 용량도 최적화했어요. 마음에 드는 장난감과 함께, 나만의 속도로 쉬어 가세요." },
    { title: "다음에는 어떤 장난감이 좋을까요?", body: "원하는 왁뿌볼·말랑이·슬라임·키캡이 있다면 요청 게시판에 남겨주세요. 모양이나 색만 알려주셔도 좋아요. 닉네임으로 작성할 수 있고, 글은 관리자 승인 후 공개됩니다." }
  ] },
  en: { title: "More room for little favorites. Wakppop 2.6.10", summary: "A tidier toy collection, easier storage and a clearer view of your game rankings.", intro: "Finding, collecting and revisiting your favorite toys feels a little easier. Wakppop 2.6.10 is available on the App Store and Google Play.", sections: [
    { title: "Find your toys more easily", body: "We reorganized wax ball, squishy and keycap collections and toy storage. Scrolling through the bottom of the collection and reaching draw buttons are now easier." },
    { title: "Your rankings at a glance", body: "My Page now shows your game rankings in an expandable vertical list. We also adjusted ranking image sizes and the Hall of Fame layout." },
    { title: "A lighter little playground", body: "We tidied up the featured toy stands and optimized the app size. Take a break with your favorite toy, at your own pace." },
    { title: "What should we make next?", body: "Tell us about the wax ball, squishy, slime or keycap you would like. A shape or color is enough to start. You can post with a nickname; messages become public after administrator approval." }
  ] },
  ja: { title: "お気に入りを、もっと見つけやすく。2.6.10", summary: "おもちゃの収納とコレクション、ゲーム順位の表示を整えました。", intro: "好きなおもちゃを探して、集めて、また遊ぶ時間をもっと快適に。ワップポップ2.6.10をApp StoreとGoogle Playで公開しました。", sections: [
    { title: "おもちゃを探しやすく", body: "ワックスボール・スクイーズ・キーキャップのコレクションと収納を整理しました。コレクション下部のスクロールや抽選ボタンへのアクセスも改善しています。" },
    { title: "ゲーム順位をひと目で", body: "マイページのゲーム順位を、折りたためる縦型リストに変更しました。ランキング画像の大きさと殿堂入りの配置も整えました。" },
    { title: "小さなところも軽やかに", body: "代表のおもちゃの台座を整理し、アプリ容量も最適化しました。お気に入りのおもちゃと、自分のペースでひと休みしてください。" },
    { title: "次はどんなおもちゃがいいですか？", body: "欲しいワックスボール・スクイーズ・スライム・キーキャップをリクエストしてください。形や色だけでも大丈夫です。ニックネームで投稿でき、管理者の承認後に公開されます。" }
  ] }
}];
export const newsLabels = {
 ko: { name:"왁뿌팝 소식", eyebrow:"WAKPPOP JOURNAL", title:"작은 장난감의,\n새로운 이야기.", lead:"업데이트 소식과 장난감 이야기를 차곡차곡 모아요. 다음에 만나고 싶은 장난감도 들려주세요.", latest:"최신 업데이트", read:"업데이트 자세히 보기", all:"모든 소식", toys:"장난감 도감", toysBody:"왁뿌볼·말랑이·슬라임·키캡을 둘러보세요.", glossary:"장난감·소리 사전", glossaryBody:"궁금한 소재와 촉감, ASMR 용어를 찾아보세요.", requests:"다음 장난감 제안하기", requestsBody:"모양·색·소리, 여러분의 아이디어를 들려주세요.", app:"왁뿌팝 소개", back:"모든 소식 보기", download:"업데이트하고 만나보세요", store:"스토어에서 기기별 제공 여부를 확인해 주세요.", archive:"새 글은 이곳에 계속 쌓여요.", source:"공식 업데이트 안내" },
 en: { name:"Wakppop news", eyebrow:"WAKPPOP JOURNAL", title:"Little toys.\nNew stories.", lead:"Updates and toy stories, collected in one place. Tell us what you would like to play with next.", latest:"LATEST UPDATE", read:"Read the update", all:"All stories", toys:"Explore the toys", toysBody:"Discover wax balls, squishies, slime and keycaps.", glossary:"Toy & sound glossary (KO)", glossaryBody:"Explore materials, textures and ASMR terms in Korean.", requests:"Suggest the next toy", requestsBody:"Share the shapes, colors and sounds you imagine.", app:"About Wakppop", back:"All stories", download:"Update and take a little break", store:"Check your store for availability on your device.", archive:"New stories will keep growing here.", source:"Official release notes" },
 ja: { name:"ワップポップのお知らせ", eyebrow:"WAKPPOP JOURNAL", title:"小さなおもちゃ、\n新しいお話。", lead:"アップデートやおもちゃのお話を集めました。次に遊びたいおもちゃも教えてください。", latest:"最新アップデート", read:"アップデートを読む", all:"すべてのお知らせ", toys:"おもちゃ図鑑", toysBody:"ワックスボール・スクイーズ・スライム・キーキャップを紹介。", glossary:"おもちゃ・音の辞典（韓国語）", glossaryBody:"素材や質感、ASMRの言葉を調べましょう。", requests:"次のおもちゃを提案", requestsBody:"形・色・音、アイデアをお待ちしています。", app:"ワップポップについて", back:"すべてのお知らせ", download:"更新して、ひと休み", store:"端末での提供状況は各ストアでご確認ください。", archive:"新しいお話をここに増やしていきます。", source:"公式アップデート情報" }
};
