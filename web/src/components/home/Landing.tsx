import {
  MapPin,
  ReceiptText,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import QuoteCard from "@/components/ui/QuoteCard";
import { quotes } from "@/lib/preview-data";

// 랜딩(C-01): 로그인 전 첫 화면.
// "AI 티"를 줄이려고 한 것 (.interface-design/system.md):
//  - 뻔한 구호 대신, 이 서비스가 실제로 지키는 규칙(인증·주소 공개 범위·가격 공개)을 문장으로 보여 줍니다.
//  - 말로 설명하는 대신 실제 견적 카드(예시)를 그대로 보여 줘서, 받게 될 정보를 눈으로 확인하게 합니다.
//  - 똑같은 카드 3개 대신 신뢰 규칙은 아이콘 목록, 진행 순서는 세로 타임라인으로 형태를 다르게 했습니다.

// 신뢰 규칙: 통계 숫자(아직 없음)를 지어내지 않고, 서비스 정책으로 약속할 수 있는 것만 씁니다.
const PROMISES: { key: "verified" | "address" | "price"; icon: LucideIcon }[] =
  [
    { key: "verified", icon: ShieldCheck },
    { key: "address", icon: MapPin },
    { key: "price", icon: ReceiptText },
  ];
const STEPS = ["request", "compare", "book"] as const;

export default async function Landing({
  loggedIn = false,
}: {
  loggedIn?: boolean;
}) {
  const t = await getTranslations("home");
  const example = quotes[0]; // 랜딩에 보여 줄 예시 견적 (가짜 데이터, 화면에 "예시"라고 표시)

  return (
    <>
      <PublicHeader loggedIn={loggedIn} />
      <main className="mx-auto w-full max-w-md flex-1 px-5 pb-12 pt-8 md:grid md:max-w-[1120px] md:grid-cols-[1fr_400px] md:gap-x-16 md:pt-16">
        {/* ---- 왼쪽(앱에서는 위): 첫 문장과 행동 ---- */}
        <section>
          <p className="text-sm font-semibold text-cta">{t("eyebrow")}</p>
          <h1 className="mt-2 text-[28px] font-bold leading-snug tracking-tight md:text-[40px]">
            {t("headline1")}
            <br />
            {t("headline2")}
          </h1>
          <p className="mt-3 text-muted md:text-lg">{t("lead")}</p>

          <div className="mt-6 flex flex-col gap-2 md:max-w-[360px]">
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

          {/* 신뢰 규칙: 카드 대신 아이콘 + 문장 목록 (카드 3개 나열 피하기) */}
          <ul className="mt-10 flex flex-col gap-4">
            {PROMISES.map(({ key, icon: Icon }) => (
              <li key={key} className="flex gap-3">
                <Icon
                  size={20}
                  strokeWidth={1.8}
                  className="mt-0.5 shrink-0 text-cta"
                  aria-hidden
                />
                <div>
                  <p className="font-semibold">{t(`promises.${key}.title`)}</p>
                  <p className="text-sm text-muted">
                    {t(`promises.${key}.desc`)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ---- 오른쪽(앱에서는 아래): 실제로 받게 될 견적 카드 예시 ---- */}
        <section className="mt-12 md:row-span-2 md:mt-0">
          <h2 className="text-lg font-bold">{t("exampleTitle")}</h2>
          <p className="mb-3 text-sm text-muted">{t("exampleDesc")}</p>
          <QuoteCard quote={example} example />
        </section>

        {/* ---- 진행 순서: 세로 타임라인 (번호 원을 선으로 잇기) ---- */}
        <section className="mt-12">
          <h2 className="mb-4 text-lg font-bold">{t("howTitle")}</h2>
          <ol>
            {STEPS.map((step, i) => (
              <li key={step} className="flex gap-3">
                {/* 번호 원 + 아래로 이어지는 선 (마지막 단계에는 선 없음) */}
                <div className="flex flex-col items-center">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-cta">
                    {i + 1}
                  </span>
                  {i < STEPS.length - 1 && (
                    <span className="w-px flex-1 bg-line" aria-hidden />
                  )}
                </div>
                <div className={i < STEPS.length - 1 ? "pb-6" : ""}>
                  <p className="font-semibold leading-7">
                    {t(`steps.${step}.title`)}
                  </p>
                  <p className="text-sm text-muted">
                    {t(`steps.${step}.desc`)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </>
  );
}
