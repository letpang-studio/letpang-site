import type { Metadata } from "next";
import { SITE } from "./site";

const origin = "https://www.letpang.com";

export type GamePage = {
  slug: string;
  name: string;
  englishName: string;
  storeName: string;
  icon: string;
  screen: { src: string; width: number; height: number; alt: string };
  release?: { version: string; date: string; platform: string; notes: string[] };
  extraArt?: { src: string; width: number; height: number; alt: string };
  appStoreUrl?: string;
  playStoreUrl?: string;
  webUrl?: string;
  category: "EducationalApplication" | "GameApplication";
  genre: string;
  theme: { bg: string; ink: string; soft: string; word: string };
  title: string;
  description: string;
  keywords: string[];
  eyebrow: string;
  headline: [string, string];
  lead: string;
  facts: [string, string][];
  featuresTitle: [string, string];
  features: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  fineprint: string;
  downloadTitle: string;
  inLanguage: string[];
};

const g = SITE.games;

export const gamePages: GamePage[] = [
  {
    slug: "hangulpop", name: "한글팝", englishName: "Hangul Pop", storeName: "한글팝: 한국어 배우기",
    icon: g.hangulPop.iconUrl,
    screen: { src: "/screens/hangul-pop-home-ko-v2.jpg", width: 444, height: 789, alt: "우리 동네 장소를 골라 한국어 대화를 시작하는 한글팝 홈 화면" },
    appStoreUrl: g.hangulPop.appStoreUrl, playStoreUrl: g.hangulPop.playStoreUrl,
    category: "EducationalApplication", genre: "한국어 학습",
    theme: { bg: "#e7e6f7", ink: "#5b5690", soft: "#c8c3e8", word: "안녕" },
    title: "한글팝 — 게임으로 배우는 쉬운 한국어 (한국어 배우기 앱)",
    description: "쉬운 한국어를 재미있는 게임으로! 우리 동네 생활 대화, 단어 줄다리기와 문장 만들기, 생활 게임 6종, 마이룸 꾸미기까지. 786일차까지 모든 장면 레슨이 열린 렛팡 한글팝을 iOS·Android에서 만나보세요.",
    keywords: ["한글팝", "Hangul Pop", "한국어 배우기", "한국어 학습 앱", "한국어 게임", "외국인 한국어", "Learn Korean", "Korean learning app", "쉬운 한국어", "한국어 회화"],
    eyebrow: "EASY KOREAN. FUN GAMES.",
    headline: ["쉬운 한국어,", "재미있는 게임."],
    lead: "우리 동네를 돌아다니며 생활 대화를 익히고,\n배운 단어로 생활 게임을 즐기고,\n모은 코인으로 나만의 방을 꾸며요.",
    facts: [["공개된 레슨", "786일차 전부"], ["생활 게임", "6종"], ["만날 수 있어요", "iOS + Android"]],
    featuresTitle: ["외운 한국어가,", "생활 속 한국어가 될 때까지."],
    features: [
      { title: "우리 동네 생활 대화", text: "우리 집, 편의점처럼 익숙한 장소를 골라 그곳에서 쓰는 짧은 한국어를 연습해요. 대화 상대나 이야기 주제로 고를 수도 있어요." },
      { title: "단어 줄다리기·문장 만들기", text: "뜻을 보고 맞는 단어를 골라 라이벌과 줄다리기를 하고, 단어 조각을 순서대로 맞춰 한국어 문장을 완성해요." },
      { title: "생활 게임 6종", text: "재활용 트리플, 보물 옥션, 동네 지하철, 배달 게임, 편의점 알바, 두근두근 팝업으로 한국의 일상을 놀이처럼 만나요." },
      { title: "마이룸 꾸미기", text: "게임에서 모은 코인으로 화분, 책, 인형 같은 소품을 사서 나만의 작은 방을 채워요." },
    ],
    faq: [
      { q: "한글팝은 어떤 앱인가요?", a: "렛팡 스튜디오가 만든 한국어 학습 앱입니다. 생활 속 장면에서 쓰는 한국어 대화를 익히고, 대화 속 낱말과 문장으로 미니게임을 즐기며, 게임에서 모은 코인으로 마이룸을 꾸밉니다." },
      { q: "한국어를 처음 배우는 사람도 쓸 수 있나요?", a: "네. 쉬운 생활 대화부터 시작하고, 뜻을 보고 단어를 고르거나 단어 조각을 맞춰 문장을 만드는 방식이라 입문자도 가볍게 시작할 수 있습니다. 786일차까지 모든 장면 레슨이 열려 있어 원하는 장면을 골라 학습할 수 있습니다." },
      { q: "무료인가요?", a: "무료로 다운로드할 수 있으며 광고가 포함됩니다. 홈 대화는 하루 5개까지 무료이고, 광고를 보면 하루 3개를 더 할 수 있습니다. 프리미엄은 대화를 무제한으로, 광고 없이 이용할 수 있습니다. 가격은 스토어 결제 화면에서 확인해 주세요." },
      { q: "아이폰과 안드로이드에서 이용할 수 있나요?", a: "App Store와 Google Play에서 내려받을 수 있습니다. 기기 호환성과 연령 등급은 각 스토어에서 확인해 주세요." },
    ],
    fineprint: "무료 다운로드 · 광고 및 선택형 프리미엄 구매 포함",
    downloadTitle: "오늘부터, 한국어와 조금 더 친해져요.",
    inLanguage: ["ko", "en"],
  },
  {
    slug: "japanese-pop", name: "일어팝", englishName: "Japanese Pop", storeName: "여행 일본어 회화: 일어팝",
    icon: g.japanesePop.iconUrl,
    screen: { src: "/screens/japanese-pop-home.jpg", width: 444, height: 961, alt: "나리타공항에서 첫 일본 여행을 시작하는 일어팝 홈 화면" },
    appStoreUrl: g.japanesePop.appStoreUrl, playStoreUrl: g.japanesePop.playStoreUrl,
    category: "EducationalApplication", genre: "여행 일본어",
    theme: { bg: "#f6e3e1", ink: "#8e3f45", soft: "#e9c2bf", word: "旅" },
    title: "일어팝 — 일본 여행 가기 전에 게임으로 배우는 여행 일본어 회화",
    description: "나리타공항부터 교토·오사카까지 12개 지역 100개 여행으로 배우는 여행 일본어. 한국어 뜻과 한글 발음으로 시작해 핵심 문장 500개, 표현 1,000개, 미니게임 20종으로 연습해요. 일어팝 iOS·Android.",
    keywords: ["일어팝", "Japanese Pop", "여행 일본어", "일본어 회화", "일본어 공부 앱", "일본 여행 일본어", "히라가나", "가타카나", "일본어 게임", "일본어 배우기"],
    eyebrow: "MY JAPAN TRIP",
    headline: ["일본에서 보내는", "첫 번째 여행."],
    lead: "일본어를 몰라도 괜찮아요.\n한국어 뜻과 한글 발음을 보며 시작해,\n나리타공항부터 귀국까지 여행하듯 익혀요.",
    facts: [["여행 지도", "12개 지역 · 100개 여행"], ["배울 거리", "문장 500 · 표현 1,000"], ["만날 수 있어요", "iOS + Android"]],
    featuresTitle: ["가기 전에 연습하고,", "가서는 바로 말해요."],
    features: [
      { title: "표현 학습 → 문장 조합 → 여행 실전", text: "여행 하나를 3단계로 진행해요. 표현을 듣고 익힌 뒤 문장을 맞추고, 현지 사람과의 대화와 미션으로 마무리해요." },
      { title: "여행 수첩", text: "핵심 문장 500개와 단어·표현 1,000개를 일본어·한국어·한글 발음으로 찾아보고, 즐겨찾기와 오답 복습도 할 수 있어요." },
      { title: "게임 센터와 라멘 러시", text: "라멘 주문, 카페, 다코야키 같은 여행 장면을 담은 미니게임 20종으로 놀면서 다시 연습해요." },
      { title: "히라가나·가타카나와 30일 챌린지", text: "글자가 처음이면 일본어 기초부터. 30일 챌린지로 매일 조금씩 이어가고, 여권에 여행 도장을 모아요." },
    ],
    faq: [
      { q: "일어팝은 어떤 앱인가요?", a: "일본어를 처음 접하는 한국인을 위한 여행 일본어 게임입니다. 12개 지역 100개 여행 시나리오와 300개 스테이지로 구성되어 있고, 표현을 익히고 문장을 조합한 뒤 여행 상황에서 알맞은 일본어를 고르는 순서로 진행합니다." },
      { q: "일본어를 하나도 몰라도 되나요?", a: "네. 한국어 뜻과 한글 발음을 보며 시작할 수 있고, 일본어 음성을 기본 속도와 느린 속도로 들을 수 있습니다. 히라가나와 가타카나를 소리와 함께 익히는 일본어 기초 메뉴도 있습니다." },
      { q: "회원가입이 필요한가요?", a: "계정 가입 없이 바로 시작할 수 있으며, 학습 기록은 기기에 저장됩니다." },
      { q: "무료인가요? 광고가 있나요?", a: "무료로 다운로드할 수 있으며 하단 배너 광고와 전면 광고가 포함됩니다. 선택형 구매 항목과 가격은 스토어와 앱 안내를 확인해 주세요." },
    ],
    fineprint: "무료 다운로드 · 광고 포함",
    downloadTitle: "일본 가기 전, 일어팝으로 미리 떠나요.",
    inLanguage: ["ko", "ja"],
  },
  {
    slug: "hangulpop-travel", name: "한글팝 트래블", englishName: "Hangul Pop Travel", storeName: "한글팝: 여행 한국어",
    release: { version: "1.0.8", date: "2026-12-09", platform: "iOS · Android", notes: ["학습 화면의 글자와 여백을 정리해 스크롤을 줄였어요.", "한 번 눌러 말하기를 시작하고 결과를 간결하게 확인할 수 있어요.", "문장 조합 효과음, 결과 화면 다시 듣기, 장면 그림을 개선했어요."] },
    icon: g.hangulPopTravel.iconUrl,
    screen: { src: "/screens/hangul-pop-travel.jpg", width: 393, height: 852, alt: "한국 여행 상황별 한국어를 배우는 한글팝 트래블 화면" },
    appStoreUrl: g.hangulPopTravel.appStoreUrl, playStoreUrl: g.hangulPopTravel.playStoreUrl,
    category: "EducationalApplication", genre: "여행 한국어",
    theme: { bg: "#dfefe7", ink: "#34685c", soft: "#bcded0", word: "여행" },
    title: "한글팝 트래블 — 한국 여행에서 바로 쓰는 여행 한국어 회화",
    description: "카페 주문, 길 묻기, 숙소 체크인까지. 8개 여행지 80개 상황에서 한국어 대화를 듣고 문장을 만들어 말해 봐요. 내 이름을 한글로 담은 명함도 만들 수 있는 한글팝 트래블.",
    keywords: ["한글팝 트래블", "Hangul Pop Travel", "여행 한국어", "Travel Korean", "Korean for travel", "한국 여행 한국어", "한국어 회화", "한글 명함", "한글 이름"],
    eyebrow: "KOREAN FOR YOUR NEXT TRIP",
    headline: ["한국 여행에서", "바로 쓰는 한국어."],
    lead: "공항에서 짐을 찾고, 카페에서 주문하고,\n길을 묻는 순간까지.\n여행에서 꼭 필요한 한국어만 골라 연습해요.",
    facts: [["여행 상황", "8개 여행지 · 80개 상황"], ["연습 방법", "듣기 · 문장 만들기 · 말하기"], ["만날 수 있어요", "iOS + Android"]],
    featuresTitle: ["듣고, 만들고,", "직접 말해 보는 여행 한국어."],
    features: [
      { title: "8개 여행지 80개 상황", text: "공항 수하물 찾기, 카페 주문, 길 묻기처럼 여행에서 실제로 마주치는 장면으로 구성했어요." },
      { title: "듣고 문장을 만들어요", text: "자동 재생되는 한국어 대화를 듣고 단어 조각으로 문장을 완성해요. 정답 후에는 더 간결한 흐름으로 다음 학습을 이어가요." },
      { title: "말하기 일치율", text: "음성 인식으로 내가 말한 문장과 연습 문장이 얼마나 일치하는지 보여줘요. 원어민 발음 점수가 아닌 문장 비교 결과예요." },
      { title: "한글 명함·저장한 표현", text: "이름, 캐릭터, 짧은 소개를 담은 한글 명함을 이미지로 저장해 공유하고, 자주 쓰는 표현은 큰 글씨로 꺼내 보여줄 수 있어요." },
    ],
    faq: [
      { q: "한글팝 트래블은 어떤 앱인가요?", a: "한국을 여행하는 외국인을 위한 여행 한국어 앱입니다. 8개 여행지 80개 상황에서 한국어 대화를 듣고, 단어 조각으로 문장을 만들고, 직접 말해 보며 연습합니다." },
      { q: "어떤 언어로 안내되나요?", a: "앱 화면과 표현의 뜻은 영어, 일본어, 중국어 번체(대만), 스페인어, 베트남어로 제공됩니다." },
      { q: "말하기 점수는 어떻게 계산되나요?", a: "음성 인식으로 인식된 문장과 연습 문장이 얼마나 일치하는지 보여주는 결과이며, 원어민 발음을 평가하는 점수가 아닙니다." },
      { q: "무료인가요?", a: "무료로 다운로드할 수 있으며 광고가 포함됩니다. 일회성 앱 내 구입으로 광고를 제거할 수 있습니다." },
    ],
    fineprint: "무료 다운로드 · 광고 포함 · 일회성 구매로 광고 제거",
    downloadTitle: "다음 한국 여행, 한국어 한마디부터.",
    inLanguage: ["ko", "en", "ja", "zh-TW", "es", "vi"],
  },
  {
    slug: "gachapop", name: "가챠팝", englishName: "Gacha Pop", storeName: "가챠:가챠팝(랜덤뽑기·캐릭터수집)",
    icon: g.gachaPop.iconUrl,
    screen: { src: "/screens/gachapop.jpg", width: 444, height: 789, alt: "캡슐 뽑기로 귀여운 친구를 모으는 가챠팝 화면" },
    appStoreUrl: g.gachaPop.appStoreUrl, playStoreUrl: g.gachaPop.playStoreUrl,
    category: "GameApplication", genre: "캐주얼 수집 게임",
    theme: { bg: "#edf3dc", ink: "#5e6b2f", soft: "#d3e0ae", word: "gacha" },
    title: "가챠팝 — 랜덤뽑기로 귀여운 캐릭터 720종 모으는 수집 게임",
    description: "캡슐 뽑기로 30개 시리즈 360종의 친구를 모으고, 반짝이 버전까지 도감 720종을 채워요. 머지 주문, 스티커북, 피규어 진열장 꾸미기와 진열장 정리 게임 100스테이지까지. 렛팡 가챠팝.",
    keywords: ["가챠팝", "Gacha Pop", "가챠 게임", "랜덤뽑기 게임", "캡슐 뽑기", "캐릭터 수집 게임", "피규어 진열장", "스티커북", "머지 게임"],
    eyebrow: "A LITTLE SURPRISE IN EVERY CAPSULE",
    headline: ["두근두근 캡슐 속,", "오늘의 친구는?"],
    lead: "캡슐을 돌려 귀여운 친구를 만나고,\n겹친 친구는 반짝이로 합성하고,\n스티커북과 진열장을 나만의 컬렉션으로 채워요.",
    facts: [["모을 친구", "30개 시리즈 · 도감 720종"], ["매일 받는 티켓", "무료 2장"], ["만날 수 있어요", "iOS + Android"]],
    featuresTitle: ["뽑고, 합치고,", "예쁘게 모아 두는 재미."],
    features: [
      { title: "30개 시리즈 360종 친구", text: "캡슐 뽑기로 친구를 모으고, 중복된 친구는 반짝이 버전으로 합성해 일반과 반짝이를 합친 도감 720종을 채워요." },
      { title: "머지 주문", text: "같은 친구를 합쳐 손님의 주문을 완성하는 머지 게임으로 티켓 조각을 모아요." },
      { title: "스티커북·피규어 진열장", text: "시리즈별 스티커북을 채우고 진열장을 꾸며요. 완성한 진열장은 사진으로 저장하거나 공유할 수 있어요." },
      { title: "진열장 정리 게임", text: "같은 친구 셋을 모아 진열장을 정리하는 100개 스테이지에 도전해요." },
    ],
    faq: [
      { q: "가챠팝은 어떤 게임인가요?", a: "캡슐 뽑기로 귀여운 친구를 모으는 수집 게임입니다. 30개 시리즈 360종의 친구와 반짝이 버전을 합쳐 도감 720종을 채우고, 머지 주문과 스티커북·진열장 꾸미기를 즐깁니다." },
      { q: "뽑기 티켓은 어떻게 얻나요?", a: "매일 무료 티켓 2장을 받고, 미션이나 게임으로 얻은 티켓 조각을 모아 뽑기에 사용할 수 있습니다." },
      { q: "뽑은 캐릭터를 실제 상품으로 바꿀 수 있나요?", a: "아니요. 게임 안의 수집 요소이며 실제 상품이나 현금으로 교환할 수 없습니다." },
      { q: "수집 기록은 어디에 저장되나요?", a: "수집 기록은 기기에 저장되며, 설정에서 백업 파일을 저장할 수 있습니다." },
    ],
    fineprint: "무료 다운로드 · 광고 포함",
    downloadTitle: "오늘은 어떤 친구가 나올까요?",
    inLanguage: ["ko"],
  },
  {
    slug: "color-sense", name: "Color Sense: 고양이 색 찾기", englishName: "Color Sense", storeName: "Color Sense: 고양이 색 찾기",
    release: { version: "3.1.5", date: "2026-12-06", platform: "iOS 3.1.3 · Android", notes: ["사쿠라와 새 친구 마리로·아홀로틀냥, 성장 3단계와 놀이·착용 모습을 추가했어요.", "사쿠라 앱 아이콘을 바꾸고, 가구 위 소품 배치와 고양이 썸네일 정렬을 개선했어요.", "기존 진행 기록과 구매 내역은 그대로 유지돼요."] },
    icon: g.colorSense.iconUrl,
    screen: { src: "/screens/cats-puzzle-v2.webp", width: 333, height: 592, alt: "여러 고양이 중 다른 색 고양이를 찾는 Color Sense 퍼즐 화면" },
    appStoreUrl: g.colorSense.appStoreUrl, playStoreUrl: g.colorSense.playStoreUrl,
    category: "GameApplication", genre: "컬러 퍼즐",
    theme: { bg: "#f5e8d9", ink: "#8c664b", soft: "#e7c9a6", word: "meow" },
    title: "Color Sense: 고양이 색 찾기 — 다른 색 고양이를 찾는 컬러 퍼즐 게임",
    description: "여러 고양이 중 살짝 다른 색 고양이 한 마리를 찾아요. 색 조각과 경험치로 신비로운 알을 만들어 새 고양이를 모으고, 고양이를 키우며 방을 꾸미는 렛팡의 컬러 퍼즐 게임.",
    keywords: ["Color Sense", "컬러센스", "고양이 색 찾기", "색깔 찾기 게임", "컬러 퍼즐", "고양이 게임", "색감 테스트", "다른 색 찾기"],
    eyebrow: "ONE DIFFERENT CAT",
    headline: ["다른 색 한 마리,", "찾아볼 고양?"],
    lead: "비슷해 보이는 고양이들 사이에서\n살짝 다른 색 한 마리를 찾아요.\n찾을수록 새 고양이 친구가 늘어나요.",
    facts: [["게임 방식", "다른 색 고양이 찾기"], ["정규 게임", "20 스테이지"], ["만날 수 있어요", "iOS + Android"]],
    featuresTitle: ["색을 찾고,", "고양이를 모으고, 방을 꾸며요."],
    features: [
      { title: "다른 색 고양이 찾기", text: "여러 마리 중 살짝 다른 색의 고양이 한 마리를 찾는 컬러 퍼즐이에요." },
      { title: "신비로운 알", text: "스테이지를 마치면 얻는 색 조각과 경험치로 신비로운 알을 만들어 새 고양이를 만나요." },
      { title: "고양이 키우기", text: "모은 고양이를 성장시키며 나만의 고양이 컬렉션을 만들어요." },
      { title: "방 꾸미기", text: "고양이만 있던 방에 가구를 사서 하나씩 채워 가요." },
    ],
    faq: [
      { q: "Color Sense는 어떤 게임인가요?", a: "여러 고양이 중 색이 살짝 다른 고양이 한 마리를 찾는 컬러 퍼즐 게임입니다. 스테이지를 마치면 색 조각과 경험치를 얻고, 이것으로 신비로운 알을 만들어 새 고양이를 모읍니다." },
      { q: "고양이를 모은 뒤에는 무엇을 하나요?", a: "고양이를 성장시키고, 가구를 사서 고양이 방을 꾸밀 수 있습니다." },
      { q: "무료인가요?", a: "무료로 다운로드할 수 있으며 광고가 포함됩니다. 초기 색감 테스트에는 광고를 보고 받는 힌트가 있습니다." },
    ],
    fineprint: "무료 다운로드 · 광고 포함",
    downloadTitle: "오늘의 다른 색 고양이를 찾아보세요.",
    inLanguage: ["ko"],
  },
  {
    slug: "dasi-uri", name: "무지개다리: 다시, 우리", englishName: "Rainbow Bridge: Pet Memorial", storeName: "무지개다리: 다시, 우리 (펫로스 추모)",
    icon: "/icons/dasi-uri.png",
    screen: { src: "/art/dasi-garden-path.webp", width: 1000, height: 732, alt: "별빛 동산으로 이어지는 무지개다리 추모 공간의 산책길" },
    appStoreUrl: "https://apps.apple.com/kr/app/id6834628794", playStoreUrl: "https://play.google.com/store/apps/details?id=com.letpang.dasiuri", webUrl: "/dasi-uri/index.html",
    category: "GameApplication", genre: "반려동물 추모",
    theme: { bg: "#e9e7f4", ink: "#5a5486", soft: "#cfcbe6", word: "별빛" },
    title: "무지개다리: 다시, 우리 — 펫로스 반려동물 추모 공간",
    description: "무지개다리를 건넌 강아지와 고양이를 기억하는 펫로스 추모 공간. 사진으로 수채화 초상화를 만들고, 촛불을 밝혀 별빛 동산에서 함께 산책하고, 추억을 앨범에 남겨요. App Store·Google Play와 웹에서 만나요.",
    keywords: ["무지개다리", "다시 우리", "펫로스", "반려동물 추모", "강아지 추모", "고양이 추모", "반려동물 추모 앱", "펫로스 증후군", "반려동물 수채화 초상화"],
    eyebrow: "A GARDEN OF MEMORIES",
    headline: ["보고 싶은 아이를,", "별빛 동산에서 다시."],
    lead: "무지개다리를 건넌 강아지와 고양이를\n천천히 기억하는 공간이에요.\n촛불을 밝히면 아이가 곁으로 와요.",
    facts: [["함께할 수 있어요", "강아지 · 고양이"], ["계정", "가입 없이 시작"], ["만날 수 있어요", "iOS + Android + 웹"]],
    featuresTitle: ["함께하고 싶었던 순간을,", "한 장씩 남겨요."],
    features: [
      { title: "수채화 초상화", text: "아이의 사진을 골라 수채화 초상화로 만들고, 미리 보고 저장할 수 있어요." },
      { title: "촛불과 별빛 동산 산책", text: "별빛 봉안당의 자리를 꾸미고 촛불을 켜면 아이가 나타나요. 동산을 함께 산책하고, 편지를 쓰고, 기억의 나무에 물을 줘요." },
      { title: "추억의 문", text: "첫눈 밟기, 소풍 도시락 나누기, 모닥불 곁에서 별 잇기처럼 함께하고 싶었던 순간을 다시 만나요. 고양이와는 창가 풍경 보기와 낚싯대 놀이도 할 수 있어요." },
      { title: "사진관 앨범", text: "마음에 드는 장면은 사진관 앨범에 저장해 언제든 다시 꺼내 볼 수 있어요." },
    ],
    faq: [
      { q: "무지개다리: 다시, 우리는 어떤 앱인가요?", a: "떠나보낸 강아지와 고양이를 추모하는 반려동물 추모 게임입니다. 아이의 모습을 고르고, 촛불을 밝혀 별빛 동산에서 함께 산책하며, 추억의 장면을 사진관 앨범에 남길 수 있습니다." },
      { q: "회원가입이 필요한가요? 사진은 어디에 저장되나요?", a: "계정 없이 시작할 수 있으며, 기록과 사진은 기기에 저장됩니다. 글꼴이 앱에 내장되어 인터넷 연결 없이도 글을 읽을 수 있습니다." },
      { q: "어디에서 이용할 수 있나요?", a: "App Store와 Google Play에서 내려받을 수 있고, 렛팡 홈페이지에서 웹으로 바로 즐길 수도 있습니다." },
    ],
    fineprint: "계정 없이 시작 · 기록과 사진은 기기에 저장",
    downloadTitle: "오늘, 보고 싶은 아이를 만나러 가요.",
    inLanguage: ["ko"],
  },
  {
    slug: "younggwibang", name: "영퀴방 - 이모지 영화퀴즈", englishName: "Emoji Movie Quiz", storeName: "영퀴방 - 이모지 영화퀴즈",
    release: { version: "1.1.10", date: "2026-12-07", platform: "Android", notes: ["막히면 영화 단서와 초성, 제목 글자가 차례로 열려요. 오답도 다음 실마리가 돼요.", "단서는 한 장씩, 이전 단서는 펼쳐서 볼 수 있어요. 긴 제목과 정답 입력 화면을 더 편하게 다듬었어요.", "팝콘 아이콘과 휴대전화 안전영역, 광고 공간을 다듬었어요."] },
    icon: g.younggwibang.iconUrl,
    screen: { src: "/screens/younggwibang-home.jpg", width: 444, height: 784, alt: "PC통신 테마로 이모지 세 개와 힌트를 보며 영화를 맞히는 영퀴방 화면" },
    extraArt: { src: "/art/younggwibang-sofa.webp", width: 1600, height: 800, alt: "포포와 코니가 소파에 앉아 팝콘을 먹으며 영화를 보는 영퀴방 대표 그림" },
    playStoreUrl: g.younggwibang.playStoreUrl,
    category: "GameApplication", genre: "영화 퀴즈",
    theme: { bg: "#1a2a9c", ink: "#fff27a", soft: "#2f45c8", word: "quiz" },
    title: "영퀴방: 이모지 영화퀴즈 — 이모지 세 개와 7가지 힌트로 맞히는 영화 퀴즈 게임",
    description: "이모지 세 개, 무슨 영화일까? 한국·해외 영화 1,000편을 이모지와 7가지 힌트로 맞히는 영화 퀴즈. 오늘의 영화와 무한 모드, 순위, 포포·코니 키우기, PC통신 테마까지. 영퀴방(구 영화팝) Android.",
    keywords: ["영퀴방", "이모지 영화퀴즈", "영화 퀴즈", "영화 맞히기", "영화퀴즈 게임", "이모지 퀴즈", "영화팝", "MoviePop", "초성 퀴즈", "PC통신"],
    eyebrow: "GUESS THE MOVIE",
    headline: ["이모지 세 개,", "무슨 영화일까?"],
    lead: "🚢 ❤️ 🧊 — 떠오르는 영화가 있나요?\n이모지와 힌트로 영화를 맞히고,\n힌트를 적게 쓸수록 높은 점수를 받아요.",
    facts: [["문제 영화", "한국·해외 1,000편"], ["도움", "영화 단서 7가지 + 초성·글자"], ["만날 수 있어요", "Android"]],
    featuresTitle: ["적은 힌트로 맞히고,", "순위에 올라요."],
    features: [
      { title: "이모지와 7가지 힌트", text: "이모지 세 개를 보고 영화를 맞혀요. 막히면 장르·소재, 물건, 배경, 주제, 개봉, 감독, 배우 단서와 초성·제목 글자가 차례로 열려요. 오답을 입력해도 다음 실마리가 나와요." },
      { title: "하나씩 보니, 다시 떠올라요", text: "지금 열린 단서에 집중하고, 이전 단서는 필요할 때 펼쳐 보세요. 초성과 제목 글자도 같은 자리에서 열려 차근차근 정답에 가까워져요." },
      { title: "오늘의 영화·무한 모드·순위", text: "매일 바뀌는 오늘의 영화에 도전하고, 계속 풀기로 끝없이 즐겨요. 점수와 기록으로 순위를 겨뤄요." },
      { title: "포포와 코니, 그리고 PC통신 테마", text: "팝콘 포포나 코니를 골라 점수를 모아 5단계로 키워요. 파란 PC통신 화면 같은 테마를 고르고, 힌트·정답 효과음도 켜고 끌 수 있어요." },
    ],
    faq: [
      { q: "영퀴방은 어떤 게임인가요?", a: "이모지 세 개와 최대 7가지 힌트로 영화를 맞히는 영화 퀴즈 게임입니다. 한국·해외 영화 1,000편이 나오며, 힌트를 적게 쓸수록 높은 점수를 받습니다. 영화팝이라는 이름으로 나왔다가 영퀴방으로 이름을 바꿨습니다." },
      { q: "어떤 모드가 있나요?", a: "매일 바뀌는 오늘의 영화(데일리 챌린지)와 계속 풀 수 있는 무한 모드가 있으며, 점수·기록·순위를 제공합니다." },
      { q: "어떤 언어를 지원하나요?", a: "한국어, 영어, 일본어, 중국어 번체를 지원합니다." },
      { q: "회원가입이 필요한가요?", a: "이메일 가입 없이 익명 계정으로 바로 시작합니다. 순위에는 닉네임이 표시됩니다." },
      { q: "무료인가요? 광고가 있나요?", a: "무료로 다운로드할 수 있으며 배너 광고와 전면 광고가 포함됩니다. 선택형 일회성 구매로 광고를 제거할 수 있고, 구매는 복원할 수 있습니다." },
      { q: "아이폰에서도 할 수 있나요?", a: "현재는 Google Play에서 안드로이드용으로 제공합니다." },
    ],
    fineprint: "무료 다운로드 · 광고 포함 · 일회성 구매로 광고 제거",
    downloadTitle: "오늘의 영화, 맞혀 볼래요?",
    inLanguage: ["ko", "en", "ja", "zh-TW"],
  },
];

export const gamePagePath = (slug: string) => `/games/${slug}`;
export const findGamePage = (slug: string) => gamePages.find(p => p.slug === slug);

export function gamePageMetadata(page: GamePage): Metadata {
  const path = gamePagePath(page.slug);
  const image = page.extraArt ?? page.screen;
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: path },
    openGraph: { title: page.title, description: page.description, url: path, siteName: SITE.name, locale: "ko_KR", type: "website", images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] },
    twitter: { card: page.extraArt ? "summary_large_image" : "summary", title: page.title, description: page.description, images: [page.extraArt ? page.extraArt.src : page.icon] },
  };
}

export const organizationLd = { "@type": "Organization", "@id": `${origin}/#organization`, name: "Letpang Studio", alternateName: "렛팡 스튜디오", url: origin, logo: `${origin}/art/letpang-logo-v2.webp`, email: SITE.email, sameAs: ["https://www.youtube.com/@letpang", "https://blog.naver.com/letpang_studio"] };

const operatingSystem = (p: Pick<GamePage, "appStoreUrl" | "playStoreUrl" | "webUrl">) => [p.playStoreUrl && "Android", p.appStoreUrl && "iOS", p.webUrl && "Web"].filter(Boolean).join(", ");

export function appLd(page: GamePage) {
  const url = `${origin}${gamePagePath(page.slug)}`;
  return {
    "@type": page.category === "GameApplication" ? ["SoftwareApplication", "VideoGame"] : "SoftwareApplication",
    "@id": `${url}#app`, name: page.name, alternateName: [page.englishName, page.storeName].filter(n => n !== page.name), url,
    image: `${origin}${page.icon}`, screenshot: `${origin}${page.screen.src}`,
    applicationCategory: page.category, genre: page.genre, operatingSystem: operatingSystem(page), inLanguage: page.inLanguage,
    description: page.faq[0].a, author: { "@id": `${origin}/#organization` }, publisher: { "@id": `${origin}/#organization` },
    installUrl: [page.appStoreUrl, page.playStoreUrl].filter(Boolean),
    offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
  };
}

export function gamePageStructuredData(page: GamePage) {
  const url = `${origin}${gamePagePath(page.slug)}`;
  return { "@context": "https://schema.org", "@graph": [
    organizationLd,
    appLd(page),
    { "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: "ko", mainEntity: page.faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: SITE.name, item: `${origin}/` }, { "@type": "ListItem", position: 2, name: page.name, item: url }] },
  ] };
}
