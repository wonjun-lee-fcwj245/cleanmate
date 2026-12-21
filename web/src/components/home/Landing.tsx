import { getTranslations } from "next-intl/server";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";

// 랜딩(C-01): 로그인 전 첫 화면. DESIGN.md "5. 배치 > 랜딩 순서"
// 소개 태그 → 첫 문장 → 버튼 두 개 → "이렇게 진행돼요" 3단계
const STEPS = ["request", "compare", "book"] as const;

export default async function Landing({
  loggedIn = false,
}: {
  loggedIn?: boolean;
}) {
  const t = await getTranslations("home");
  return (
    <>
      <PublicHeader loggedIn={loggedIn} />
      <main className="mx-auto w-full max-w-md flex-1 px-5 py-8">
        <span className="inline-block rounded-tag bg-accent-soft px-2 py-0.5 text-xs font-semibold text-cta">
          {t("badge")}
        </span>
        <h1 className="mt-4 text-[28px] font-bold leading-snug">
          {t("titleLine1")}
          <br />
          <span className="text-cta">{t("titleHighlight")}</span>{" "}
          {t("titleLine2")}
        </h1>
        <p className="mt-3 text-muted">{t("lead")}</p>

        {/* 고객용 주요 버튼 하나 + 클리너용 보조 버튼. 둘 다 회원가입으로 가되, 가입 유형을 미리 골라 둡니다 */}
        <div className="mt-6 flex flex-col gap-2">
          <Link
            href="/signup"
            className="flex h-[52px] items-center justify-center rounded-card bg-cta font-semibold text-on-cta active:bg-cta-pressed"
          >
            {t("cta")}
          </Link>
          <Link
            href="/signup?role=PARTNER"
            className="flex h-12 items-center justify-center rounded-card border border-line text-[15px] font-semibold"
          >
            {t("ctaPartner")}
          </Link>
        </div>

        <h2 className="mb-3 mt-10 text-lg font-bold">{t("howTitle")}</h2>
        <ol className="flex flex-col gap-3">
          {STEPS.map((step, i) => (
            <li
              key={step}
              className="flex gap-3 rounded-card border border-line p-4"
            >
              {/* 단계 번호: 28px 원형 배지 */}
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-cta">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold">{t(`steps.${step}.title`)}</p>
                <p className="text-sm text-muted">{t(`steps.${step}.desc`)}</p>
              </div>
            </li>
          ))}
        </ol>
      </main>
    </>
  );
}
