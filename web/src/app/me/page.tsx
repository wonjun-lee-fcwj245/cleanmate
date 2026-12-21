import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import BottomTabs from "@/components/BottomTabs";
import LocaleSwitch from "@/components/LocaleSwitch";
import LogoutButton from "@/components/LogoutButton";
import Avatar from "@/components/ui/Avatar";
import StatusTag from "@/components/ui/StatusTag";
import { getCurrentUser } from "@/lib/session";

// 메뉴 줄. 아직 만들지 않은 화면은 회색 글자로만 두고 링크를 걸지 않습니다.
// (화면 ID는 docs/MVP.md 기준: U-13 내 요청 목록, U-07 예약 목록, U-08 내 장소, C-06 약관, C-07 문의)
const MENU = ["requests", "bookings", "places", "terms", "contact"] as const;

// 마이페이지(C-05): 로그인한 사람만 볼 수 있습니다. DESIGN.md "마이페이지 메뉴"
export default async function MePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login"); // 로그인 안 했으면 로그인 화면으로

  const t = await getTranslations("auth");
  const tm = await getTranslations("me");

  return (
    <>
      <header className="mx-auto flex h-14 w-full max-w-md shrink-0 items-center px-5">
        <h1 className="text-xl font-bold">{t("meTitle")}</h1>
      </header>
      <main className="mx-auto w-full max-w-md flex-1 px-5 pb-8 pt-2">
        {/* 프로필 줄: 회색 동그라미 + 이름 옆 역할 태그 + 이메일 */}
        <div className="flex items-center gap-3 rounded-card border border-line p-4">
          <Avatar name={user.name} size={48} />
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 font-semibold">
              {user.name}
              <StatusTag>{t(`role.${user.role}` as never)}</StatusTag>
            </p>
            <p className="truncate text-sm text-muted">{user.email}</p>
          </div>
        </div>

        <nav className="mt-4 flex flex-col">
          {MENU.map((key) => (
            <span
              key={key}
              className="flex h-[52px] items-center border-b border-line"
              aria-disabled
            >
              {tm(key)}
            </span>
          ))}
          {/* 언어 줄: 오른쪽 KO · EN 에서 지금 언어가 진하게 보이고, 눌러서 바로 바꿉니다 */}
          <div className="flex h-[52px] items-center justify-between border-b border-line">
            {tm("language")}
            <span className="flex items-center">
              <LocaleSwitch />
            </span>
          </div>
        </nav>

        <div className="mt-4">
          <LogoutButton />
        </div>
      </main>
      {user.role === "CUSTOMER" && <BottomTabs active="my" />}
    </>
  );
}
