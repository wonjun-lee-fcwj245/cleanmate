import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";

export const locales = ["ko", "en"] as const;
export type Locale = (typeof locales)[number];

// 요청이 올 때마다 "어떤 언어로 보여줄지"를 정하는 곳.
// 쿠키(locale)에 저장된 값을 읽고, 없으면 한국어(ko)를 기본으로 씁니다.
export default getRequestConfig(async () => {
  const saved = (await cookies()).get("locale")?.value;
  const locale: Locale = saved === "en" ? "en" : "ko";

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
