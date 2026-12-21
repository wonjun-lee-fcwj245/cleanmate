import Link from "next/link";
import { getTranslations } from "next-intl/server";
import LocaleSwitch from "./LocaleSwitch";

// 로그인 후 화면의 상단 바. DESIGN.md "상단 바"
// 앱에서는 워드마크 + 언어 전환만, 웹(md 이상)에서는 하단 탭 대신 메뉴를 여기에 보여 줍니다.
type TabId = "home" | "requests" | "bookings" | "my";
const MENU: { id: TabId; href?: string }[] = [
  { id: "home", href: "/" },
  { id: "requests" }, // 아직 화면 없음
  { id: "bookings" }, // 아직 화면 없음
  { id: "my", href: "/me" },
];

export default async function AppHeader({ active }: { active: TabId }) {
  const t = await getTranslations("home");
  const tt = await getTranslations("tabs");
  return (
    <header className="mx-auto flex h-14 w-full max-w-md shrink-0 items-center justify-between px-5 md:max-w-[1120px]">
      <Link href="/" className="text-xl font-bold text-cta">
        {t("brand")}
      </Link>
      <div className="flex items-center gap-4">
        <nav className="hidden items-center gap-5 text-sm md:flex">
          {MENU.map(({ id, href }) => {
            const cls = id === active ? "font-semibold text-cta" : "text-muted";
            return href ? (
              <Link key={id} href={href} className={cls}>
                {tt(id)}
              </Link>
            ) : (
              <span key={id} className={`${cls} opacity-50`} aria-disabled>
                {tt(id)}
              </span>
            );
          })}
        </nav>
        <LocaleSwitch />
      </div>
    </header>
  );
}
