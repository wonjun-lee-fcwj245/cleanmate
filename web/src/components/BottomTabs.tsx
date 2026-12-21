import Link from "next/link";
import {
  CalendarDays,
  ClipboardList,
  House,
  User,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

// 앱(모바일) 하단 탭. DESIGN.md "하단 탭"
// href가 없는 탭은 아직 화면이 없어서 누를 수 없게 둡니다 (없는 주소로 보내지 않기).
type TabId = "home" | "requests" | "bookings" | "my";
const TABS: { id: TabId; icon: LucideIcon; href?: string }[] = [
  { id: "home", icon: House, href: "/" },
  { id: "requests", icon: ClipboardList }, // U-13 내 요청 목록 (아직 없음)
  { id: "bookings", icon: CalendarDays }, // U-07 예약 목록 (아직 없음)
  { id: "my", icon: User, href: "/me" },
];

export default function BottomTabs({ active }: { active: TabId }) {
  const t = useTranslations("tabs");
  return (
    // md:hidden = 넓은 화면(웹)에서는 숨기고 상단 메뉴를 씁니다
    <nav
      aria-label={t("label")}
      className="sticky bottom-0 grid h-16 shrink-0 grid-cols-4 border-t border-line bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {TABS.map(({ id, icon: Icon, href }) => {
        const on = id === active;
        const cls = `flex flex-col items-center justify-center gap-1 text-[13px] ${
          on ? "font-bold text-cta" : "font-medium text-muted"
        }`;
        const inner = (
          <>
            <Icon size={22} strokeWidth={on ? 2.2 : 1.8} aria-hidden />
            {t(id)}
          </>
        );
        return href ? (
          <Link
            key={id}
            href={href}
            className={cls}
            aria-current={on ? "page" : undefined}
          >
            {inner}
          </Link>
        ) : (
          <span key={id} className={`${cls} opacity-50`} aria-disabled>
            {inner}
          </span>
        );
      })}
    </nav>
  );
}
