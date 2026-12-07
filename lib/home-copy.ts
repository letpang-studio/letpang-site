// 홈 첫 화면과 그 아래 구역의 언어별 문구
export type Locale = "ko" | "en" | "ja";

type Copy = {
  title: [string, string]; sub: string;
  spotEyebrow: string; spotTitle: [string, string]; spotMore: string; spotMoreHref: string;
  dasiTitle: string; dasiLine: string; dasiWeb: string;
};

export const homeCopy: Record<Locale, Copy> = {
  ko: {
    title: ["일상에 작은", "즐거움 한 스푼."], sub: "렛팡 스튜디오가 만들어요",
    spotEyebrow: "대표 게임", spotTitle: ["깨고, 누르고, 늘리는", "말랑한 손맛, 왁뿌팝"], spotMore: "왁뿌팝 구경하기 →", spotMoreHref: "/games/wakppop",
    dasiTitle: "무지개다리: 다시, 우리", dasiLine: "무지개다리를 건넌 반려동물을 기억하는 추모 공간", dasiWeb: "웹에서 바로 하기",
  },
  en: {
    title: ["A little more", "joy in your day."], sub: "Made by Letpang Studio",
    spotEyebrow: "Our flagship game", spotTitle: ["Crack, squish and stretch.", "Wakppop"], spotMore: "See Wakppop →", spotMoreHref: "/en/games/wakppop",
    dasiTitle: "Rainbow Bridge: Pet Memorial", dasiLine: "A gentle place to remember a pet you loved", dasiWeb: "Play on the web",
  },
  ja: {
    title: ["毎日に、", "小さな楽しみを。"], sub: "レットパンスタジオがつくっています",
    spotEyebrow: "代表ゲーム", spotTitle: ["割って、押して、のばして。", "ワップポップ"], spotMore: "ワップポップを見る →", spotMoreHref: "/ja/games/wakppop",
    dasiTitle: "虹の橋：また会おう", dasiLine: "大切なペットをしのぶ場所", dasiWeb: "ウェブ版を開く（韓国語）",
  },
};

/** 한국 스토어 주소를 언어에 맞는 나라의 주소로 바꾼다. */
export function storeUrls(locale: Locale, appStoreKr: string, play: string) {
  const country = { ko: "kr", en: "us", ja: "jp" }[locale];
  return { appStore: appStoreKr.replace("/kr/", `/${country}/`), play: locale === "ja" ? `${play}&hl=ja` : play };
}
