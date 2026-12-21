import type { Metadata } from "next";
import { IBM_Plex_Sans_KR } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import "./globals.css";

// 글꼴: next/font가 구글 폰트를 내려받아 사이트에 포함시켜 줍니다.
const plex = IBM_Plex_Sans_KR({
  variable: "--font-plex",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

// 페이지 제목·설명도 번역 메시지에서 가져옵니다 (언어에 따라 바뀜).
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  return { title: "CleanMate", description: t("description") };
}

// layout = 모든 페이지를 감싸는 바깥 틀. children 자리에 각 페이지가 들어옵니다.
export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${plex.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {/* Provider: 아래 모든 컴포넌트가 번역 메시지를 쓸 수 있게 해 줍니다 */}
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
