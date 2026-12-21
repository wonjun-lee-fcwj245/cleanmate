// 화면 모양을 보여 주기 위한 가짜 데이터입니다 (프로토타입과 같은 값).
// 실제 서비스에서는 API(Spring Boot)에서 받아옵니다. API가 생기면 이 파일을 지우고 바꿔 끼웁니다.
// 서비스·항목 이름은 번역이 필요하므로 글자 대신 "키"로 저장하고, 화면에서 t()로 바꿉니다.
// 클리너 이름, 메모, 후기 본문처럼 사람이 직접 쓴 글은 번역하지 않으므로 그대로 둡니다.

export type ServiceKey =
  | "general"
  | "moveIn"
  | "moveOut"
  | "regular"
  | "office"
  | "carpet"
  | "window"
  | "oven"
  | "fridge";

export type LanguageKey = "korean" | "english";

export type Cleaner = {
  id: number;
  name: string;
  services: ServiceKey[];
  score: number;
  reviews: number;
  years: number;
  verified: boolean; // 신원(ID)·배상책임보험 서류를 운영팀이 확인했는지
  reviewPhotos: number; // 고객이 후기에 올린 사진 수
};

export type Quote = {
  id: number;
  cleaner: Cleaner;
  price: number; // 호주 달러, GST 포함
  includes: ServiceKey[];
  language: LanguageKey;
  note: string;
};

export type Review = {
  id: number;
  score: number;
  service: ServiceKey;
  suburb: string;
  body: string;
  cleanerName: string;
};

export const cleaners: Cleaner[] = [
  { id: 1, name: "김지은 클린", services: ["moveIn", "moveOut"], score: 4.9, reviews: 128, years: 6, verified: true, reviewPhotos: 24 },
  { id: 2, name: "Sparkle Home", services: ["moveOut", "general"], score: 4.8, reviews: 86, years: 4, verified: true, reviewPhotos: 11 },
  { id: 3, name: "박민수 클리닝", services: ["carpet", "moveIn"], score: 4.7, reviews: 41, years: 3, verified: false, reviewPhotos: 0 },
];

export const quotes: Quote[] = [
  {
    id: 11,
    cleaner: cleaners[0],
    price: 420,
    includes: ["oven", "fridge", "window"],
    language: "korean",
    note: "입주 청소 전문, 2인 1조로 약 5시간 걸려요.",
  },
  {
    id: 12,
    cleaner: cleaners[1],
    price: 385,
    includes: ["oven", "window"],
    language: "english",
    note: "냉장고 내부는 $30 추가예요.",
  },
  {
    id: 13,
    cleaner: cleaners[2],
    price: 450,
    includes: ["oven", "fridge", "carpet"],
    language: "korean",
    note: "불만족 시 48시간 안에 재방문해요.",
  },
];

export const reviews: Review[] = [
  {
    id: 21,
    score: 5,
    service: "moveIn",
    suburb: "Eastwood",
    body: "오븐이랑 냉장고까지 새것처럼 해 주셨어요. 한국어로 바로 소통돼서 편했어요.",
    cleanerName: "김지은 클린",
  },
  {
    id: 22,
    score: 5,
    service: "moveOut",
    suburb: "Strathfield",
    body: "부동산 체크리스트대로 해 주셔서 보증금을 전액 돌려받았어요.",
    cleanerName: "Sparkle Home",
  },
];
