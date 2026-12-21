import Link from "next/link";
import { getTranslations } from "next-intl/server";
import LocaleSwitch from "./LocaleSwitch";

// 로그인 전 화면(랜딩·로그인·회원가입)의 상단 바. DESIGN.md "상단 바"
// 여러 화면이 같은 상단 바를 쓰므로 부품으로 빼 두었습니다.
export default async function PublicHeader({
  loggedIn = false,
}: {
  loggedIn?: boolean;
}) {
  const t = await getTranslations("home");
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex h-14 w-full max-w-[1120px] items-center justify-between px-5">
        <Link href="/" className="text-xl font-bold text-cta">
          {t("brand")}
        </Link>
        <nav className="flex items-center gap-2 text-sm font-semibold">
          {loggedIn ? (
            <Link
              href="/me"
              className="flex min-h-11 items-center px-1 text-cta"
            >
              {t("myPage")}
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="flex min-h-11 items-center px-1 text-foreground"
              >
                {t("login")}
              </Link>
              <Link
                href="/signup"
                className="flex min-h-11 items-center px-1 text-cta"
              >
                {t("signup")}
              </Link>
            </>
          )}
          {/* 프로토타입 랜딩에는 언어 전환이 없지만, 로그인 전에도 언어를 바꿀 수 있어야 해서 남겨 둡니다 */}
          <LocaleSwitch />
        </nav>
      </div>
    </header>
  );
}
