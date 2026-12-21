import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import LogoutButton from "@/components/LogoutButton";
import { getCurrentUser } from "@/lib/session";

// 마이페이지(C-05): 로그인한 사람만 볼 수 있습니다.
export default async function MePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login"); // 로그인 안 했으면 로그인 화면으로

  const t = await getTranslations("auth");
  return (
    <main className="mx-auto w-full max-w-md px-5 py-12">
      <h1 className="mb-6 text-[22px] font-bold">{t("meTitle")}</h1>
      {/* 내 정보 카드: 테두리로 구분, 그림자 없음 (DESIGN.md "6. 깊이") */}
      <div className="mb-6 rounded-card border border-line bg-background p-4">
        <p className="font-semibold">{user.name}</p>
        <p className="text-sm text-muted">{user.email}</p>
        <span className="mt-3 inline-block rounded-tag bg-accent-soft px-2 py-1 text-xs font-semibold text-cta">
          {t(`role.${user.role}` as never)}
        </span>
      </div>
      <LogoutButton />
    </main>
  );
}
