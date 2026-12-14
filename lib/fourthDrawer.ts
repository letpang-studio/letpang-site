import { findGamePage } from "./gamePages";
import { SITE } from "./site";

/** 네 번째 서랍(글자 친구들)을 함께 쓰는 게임. 영상과 단서는 같고, 서랍장 아래의 이름·스토어·소개만 게임마다 다르다 */
export type DrawerGame = { key: string; name: string; appStoreUrl: string; playStoreUrl: string; fine: string; intro: string };

const from = (slug: string, intro: string): DrawerGame => {
  const p = findGamePage(slug)!;
  return { key: slug, name: p.name, appStoreUrl: p.appStoreUrl!, playStoreUrl: p.playStoreUrl!, fine: p.fineprint, intro };
};
const free = "iPhone과 Android에서 무료로 받을 수 있어요.";

export const fourthDrawerGames: DrawerGame[] = [
  from("hangulpop", `한글팝은 쉬운 한국어를 게임으로 배우는 앱이에요. 우리 동네 장소에서 쓰는 생활 대화를 익히고, 단어 줄다리기와 문장 만들기, 생활 게임 6종을 즐기고, 모은 코인으로 마이룸을 꾸며요. ${free}`),
  { key: "hanja-explorer", name: SITE.games.hanja.titleKr, appStoreUrl: SITE.games.hanja.appStoreUrl, playStoreUrl: SITE.games.hanja.playStoreUrl, fine: "무료 다운로드 · 광고 및 선택형 프리미엄 구매 포함",
    intro: `한자팝은 오늘의 한자 4장을 카드와 획순 쓰기로 익히는 앱이에요. 한자 입문부터 8급·7급·6급 학습, 오답 복습과 모의시험까지 들어 있어요. ${free}` },
  from("japanese-pop", `일어팝은 나리타공항부터 교토·오사카까지 여행하듯 배우는 여행 일본어 앱이에요. 한국어 뜻과 한글 발음으로 시작해, 핵심 문장 500개와 표현 1,000개를 미니게임 20종으로 연습해요. ${free}`),
  from("hangulpop-travel", `한글팝 트래블은 한국 여행에서 바로 쓰는 한국어 회화 앱이에요. 카페 주문, 길 묻기, 숙소 체크인까지 8개 여행지 80개 상황에서 대화를 듣고 문장을 만들어 말해 봐요. 내 이름을 한글로 담은 명함도 만들 수 있어요. ${free}`),
];
