// 백엔드(Spring Boot) 주소. 서버 쪽 코드에서만 사용합니다. 바꾸려면 환경변수 API_URL.
export const API_URL = process.env.API_URL ?? "http://localhost:8080";

export type Role = "CUSTOMER" | "PARTNER" | "ADMIN";

export type User = {
  id: number;
  email: string;
  name: string;
  role: Role;
};
