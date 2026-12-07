// 홈 첫 화면과 그 아래 구역의 언어별 문구
export type Locale = "ko" | "en" | "ja";

export const homeCopy: Record<Locale, { title: [string, string]; sub: string }> = {
  ko: { title: ["일상에 작은", "즐거움 한 스푼."], sub: "렛팡 스튜디오가 만들어요" },
  en: { title: ["A little more", "joy in your day."], sub: "Made by Letpang Studio" },
  ja: { title: ["毎日に、", "小さな楽しみを。"], sub: "レットパンスタジオがつくっています" },
};
