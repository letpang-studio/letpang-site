// 홈 첫 화면과 그 아래 구역의 언어별 문구
export type Locale = "ko" | "en" | "ja";

type Copy = {
  title: [string, string]; sub: string;
  spotEyebrow: string; spotTitle: [string, string]; spotMore: string; spotMoreHref: string;
  filmTitle: [string, string]; filmMore: string; filmDrawer: string; outroTitle: string;
  dasiTitle: string; dasiLine: string; dasiWeb: string;
};

export const homeCopy: Record<Locale, Copy> = {
  ko: {
    title: ["작은 것들이", "사는 곳."], sub: "letpang studio",
    spotEyebrow: "왁뿌팝", spotTitle: ["깨 보기 전엔", "몰라요."], spotMore: "왁뿌팝 ›", spotMoreHref: "/games/wakppop",
    filmTitle: ["아무도 없을 때,", "우리는 놀아요."], filmMore: "친구들 만나기 ›", filmDrawer: "서랍 열어 보기 ›", outroTitle: "또 놀러 오세요.",
    dasiTitle: "무지개다리: 다시, 우리", dasiLine: "무지개다리를 건넌 반려동물을 기억하는 추모 공간", dasiWeb: "웹에서 바로 하기",
  },
  en: {
    title: ["Where little things", "live."], sub: "letpang studio",
    spotEyebrow: "Wakppop", spotTitle: ["You won’t know", "until you crack it."], spotMore: "Wakppop ›", spotMoreHref: "/en/games/wakppop",
    filmTitle: ["When no one’s around,", "we play."], filmMore: "Meet the friends ›", filmDrawer: "Open the drawer ›", outroTitle: "Come play again.",
    dasiTitle: "Rainbow Bridge: Pet Memorial", dasiLine: "A gentle place to remember a pet you loved", dasiWeb: "Play on the web",
  },
  ja: {
    title: ["小さなものたちが", "暮らすところ。"], sub: "letpang studio",
    spotEyebrow: "ワップポップ", spotTitle: ["割ってみるまで", "わからない。"], spotMore: "ワップポップ ›", spotMoreHref: "/ja/games/wakppop",
    filmTitle: ["だれもいないとき、", "わたしたちは遊ぶ。"], filmMore: "なかまに会う ›", filmDrawer: "引き出しをあける ›", outroTitle: "また遊びにきてね。",
    dasiTitle: "虹の橋：また会おう", dasiLine: "大切なペットをしのぶ場所", dasiWeb: "ウェブ版を開く（韓国語）",
  },
};

/** 한국 스토어 주소를 언어에 맞는 나라의 주소로 바꾼다. */
export function storeUrls(locale: Locale, appStoreKr: string, play: string) {
  const country = { ko: "kr", en: "us", ja: "jp" }[locale];
  return { appStore: appStoreKr.replace("/kr/", `/${country}/`), play: locale === "ja" ? `${play}&hl=ja` : play };
}
