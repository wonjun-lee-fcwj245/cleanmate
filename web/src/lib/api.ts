import createClient from "openapi-fetch";
import type { components, paths } from "@/api/schema";

// 백엔드(Spring Boot) 주소. 서버 쪽 코드에서만 사용합니다. 바꾸려면 환경변수 API_URL.
export const API_URL = process.env.API_URL ?? "http://localhost:8080";

// 타입은 직접 쓰지 않고 백엔드 계약서(contracts/openapi.json)에서 자동 생성한 것을 씁니다.
// 백엔드에서 필드 이름을 바꾸면 `npm run gen:api` 후 여기를 쓰는 코드가 타입 오류로 바로 드러나요.
type Schemas = components["schemas"];
export type User = Schemas["UserResponse"];
export type Role = User["role"];
export type SignupRequest = Schemas["SignupRequest"];
export type LoginRequest = Schemas["LoginRequest"];
export type ErrorCode = Schemas["ErrorResponse"]["code"];

// 타입이 붙은 API 클라이언트. 주소·요청 본문·응답 모양이 계약서와 다르면 컴파일 오류가 납니다.
// 예: api.POST("/api/auth/login", { body: { email, password } })
export const api = createClient<paths>({ baseUrl: API_URL, cache: "no-store" });
