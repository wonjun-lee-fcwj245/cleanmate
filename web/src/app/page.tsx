import Link from "next/link";
import { getTranslations } from "next-intl/server";
import Button from "@/components/Button";
import LocaleSwitch from "@/components/LocaleSwitch";
import { getCurrentUser } from "@/lib/session";

// 이용 방법 3단계. 순서와 번역 키 이름만 여기 두고, 글자는 messages에서 가져옵니다.
const STEPS = ["request", "compare", "book"] as const;

// page.tsx = 주소 "/" (첫 화면). 파일 위치가 곧 주소입니다.
// 글자는 직접 쓰지 않고 t("home.xxx")로 messages/ko.json, en.json 에서 가져옵니다.
// 배치는 DESIGN.md "5. 배치" 순서를 따릅니다: 상단 바 → 첫 문장 → 주요 버튼 → 섹션.
export default async function Home() {
  const t = await getTranslations("home");
  const user = await getCurrentUser(); // 로그인했으면 사용자 정보, 아니면 null

  return (
    <div className="flex flex-1 flex-col">
      {/* 상단 바: 왼쪽 워드마크, 오른쪽 로그인·언어 */}
      <header className="mx-auto flex h-14 w-full max-w-md items-center justify-between px-5">
        <Link href="/" className="text-xl font-bold text-cta">
          {t("brand")}
        </Link>
        <div className="flex items-center gap-3 text-sm font-semibold">
          {user ? (
            <Link href="/me" className="text-cta">
              {t("myPage")}
            </Link>
          ) : (
            <>
              <Link href="/login" className="text-muted">
                {t("login")}
              </Link>
              <Link href="/signup" className="text-cta">
                {t("signup")}
              </Link>
            </>
          )}
          <LocaleSwitch />
        </div>
      </header>

      {/* 첫 문장 + 이 화면의 유일한 파란 채움 버튼 */}
      <section className="mx-auto w-full max-w-md px-5 pb-10 pt-8">
        <h1 className="text-[28px] font-bold leading-snug">
          {t("titleLine1")}
          <br />
          <span className="text-cta">{t("titleHighlight")}</span> {t("titleLine2")}
        </h1>
        <p className="mt-3 text-muted">{t("lead")}</p>
        <Button className="mt-8">{t("cta")}</Button>
      </section>

      {/* 이용 방법: 옅은 회색 바탕(canvas) 위에 흰 카드 → 섹션 구분 */}
      <section className="flex-1 bg-canvas">
        <div className="mx-auto w-full max-w-md px-5 py-10">
          <h2 className="mb-3 text-lg font-bold">{t("howTitle")}</h2>
          <ol className="flex flex-col gap-3">
            {STEPS.map((step, i) => (
              <li
                key={step}
                className="flex items-center gap-4 rounded-card border border-line bg-background p-4"
              >
                {/* 단계 번호: 원형 배지 */}
                <span className="flex size-9 shrink-0 items-center justify-center rounded-pill bg-accent-soft text-sm font-bold text-cta">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{t(`steps.${step}.title`)}</p>
                  <p className="text-sm text-muted">{t(`steps.${step}.desc`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
