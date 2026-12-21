// 미리보기 화면 전용 가짜 데이터입니다. 실제 서비스에서는 API(Spring Boot)에서 받아옵니다.
// 서비스 이름은 번역이 필요하므로 글자 대신 "키"로 저장하고, 화면에서 t()로 바꿉니다.

export type ServiceKey = "moveOut" | "moveIn" | "regular" | "deep" | "window" | "oven" | "carpet";

export type Cleaner = {
  id: number;
  name: string;
  services: ServiceKey[];
  score: number;
  reviews: number;
  years: number;
  photos: number; // 작업 사진 수 (지금은 빈 칸으로 표시)
};

export type Quote = {
  id: number;
  cleaner: Cleaner;
  price: number; // 호주 달러
  includes: ServiceKey[];
  firstAvailable: string; // 가능한 첫 날짜 (YYYY-MM-DD)
};

export const cleaners: Cleaner[] = [
  { id: 1, name: "하늘 클리닝", services: ["moveOut", "deep"], score: 4.9, reviews: 128, years: 6, photos: 3 },
  { id: 2, name: "Sunny Home Care", services: ["regular", "window"], score: 4.8, reviews: 64, years: 3, photos: 3 },
  { id: 3, name: "바른손 청소", services: ["moveIn", "carpet"], score: 5.0, reviews: 22, years: 2, photos: 2 },
];

export const quotes: Quote[] = [
  { id: 11, cleaner: cleaners[0], price: 420, includes: ["oven", "window", "carpet"], firstAvailable: "2027-01-08" },
  { id: 12, cleaner: cleaners[2], price: 380, includes: ["oven", "window"], firstAvailable: "2027-01-09" },
  { id: 13, cleaner: cleaners[1], price: 455, includes: ["oven", "window", "carpet"], firstAvailable: "2027-01-08" },
];
