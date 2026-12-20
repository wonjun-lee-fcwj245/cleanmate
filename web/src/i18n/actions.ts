"use server";

import { cookies } from "next/headers";

// 서버 액션: 브라우저에서 호출하면 서버에서 실행되는 함수.
// 선택한 언어를 쿠키에 1년간 저장합니다.
export async function setLocale(locale: "ko" | "en") {
  (await cookies()).set("locale", locale, { path: "/", maxAge: 60 * 60 * 24 * 365 });
}
