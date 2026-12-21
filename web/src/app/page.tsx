import Link from "next/link";
import { getTranslations } from "next-intl/server";
import LocaleSwitch from "@/components/LocaleSwitch";
import { getCurrentUser } from "@/lib/session";

// page.tsx = 주소 "/" (첫 화면). 파일 위치가 곧 주소입니다.
// 글자는 직접 쓰지 않고 t("home.xxx")로 messages/ko.json, en.json 에서 가져옵니다.
export default async function Home() {
  const t = await getTranslations("home");
  const user = await getCurrentUser(); // 로그인했으면 사용자 정보, 아니면 null

  return (
    <main className="mx-auto w-full max-w-md px-5 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex gap-3 text-sm font-semibold">
          {user ? (
            <Link href="/me" className="text-cta">
              {t("myPage")}
            </Link>
          ) : (
            <>
              <Link href="/login">{t("login")}</Link>
              <Link href="/signup" className="text-cta">
                {t("signup")}
              </Link>
            </>
          )}
        </div>
        <LocaleSwitch />
      </div>

      <h1 className="text-3xl font-bold leading-tight">
        {t("titleLine1")}
        <br />
        <span className="text-cta">{t("titleHighlight")}</span> {t("titleLine2")}
      </h1>
      <p className="mt-3 text-muted">{t("lead")}</p>

      <button className="mt-8 w-full rounded-card bg-cta py-3.5 font-semibold text-on-cta">
        {t("cta")}
      </button>

      <div className="mt-6 flex gap-2">
        <span className="rounded-tag bg-accent-soft px-2 py-1 text-sm font-semibold text-cta">
          {t("tagWaiting")}
        </span>
        <span className="rounded-tag bg-surface-2 px-2 py-1 text-sm font-semibold text-muted">
          {t("tagClosed")}
        </span>
      </div>
    </main>
  );
}
