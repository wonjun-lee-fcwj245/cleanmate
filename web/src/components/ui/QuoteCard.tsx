import { Star } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import type { Quote } from "@/lib/preview-data";
import Avatar from "./Avatar";
import StatusTag from "./StatusTag";
import VerifiedBadge from "./VerifiedBadge";

// 이 견적이 다른 견적과 비교해 어떤 점이 두드러지는지. 비교 화면이 계산해서 넘겨 줍니다.
export type Highlight = "cheapest" | "topRated";

// 견적 카드 (고객 견적 비교). .interface-design/system.md "시그니처: 신뢰 줄"
// 위에서부터 고객이 판단하는 순서대로 놓았습니다:
//  1) 신뢰 줄: 이름 + 신원·보험 확인 배지 / 별점·후기 수·경력  ── 오른쪽 끝에 GST 포함 금액
//  2) 후기 사진 줄 (실제 고객 사진이 가장 강한 증거)
//  3) 포함 항목·언어 → 4) 클리너 메모
// 카드 전체가 "고르기" 버튼이고, 예약은 화면 아래 고정 바의 파란 버튼 하나로 합니다.
export default function QuoteCard({
  quote,
  selected = false,
  highlight,
  example = false,
}: {
  quote: Quote;
  selected?: boolean;
  highlight?: Highlight;
  example?: boolean; // 랜딩의 "예시" 카드처럼 누를 필요가 없을 때: 버튼 대신 그냥 상자로 그립니다
}) {
  const t = useTranslations("service");
  const format = useFormatter();
  const { cleaner } = quote;

  // 누를 수 있는 카드는 <button>, 보여 주기만 하는 카드는 <article> (화면 읽기 프로그램이 헷갈리지 않게)
  const Box = example ? "article" : "button";
  return (
    <Box
      {...(example
        ? {}
        : { type: "button" as const, "aria-pressed": selected })}
      // 테두리 대신 옅은 그림자(shadow-card). 고른 카드만 파란 링을 둘러 한눈에 구분합니다.
      className={`w-full rounded-box bg-background p-4 text-left shadow-card transition-shadow ${
        selected ? "ring-2 ring-cta" : ""
      }`}
    >
      {/* 비교해서 두드러지는 점이 있을 때만 맨 위에 한 줄 (모든 카드가 똑같아 보이지 않게) */}
      {(highlight || selected) && (
        <div className="mb-3 flex gap-1.5">
          {highlight && (
            <StatusTag tone="neutral">{t(`highlight.${highlight}`)}</StatusTag>
          )}
          {selected && <StatusTag>{t("selected")}</StatusTag>}
        </div>
      )}

      {/* 1) 신뢰 줄 + 금액 */}
      <div className="flex items-start gap-3">
        <Avatar name={cleaner.name} size={44} />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 font-semibold">
            <span className="truncate">{cleaner.name}</span>
            {cleaner.verified && <VerifiedBadge label={t("verified")} />}
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-sm">
            <Star
              size={14}
              className="shrink-0 fill-star text-star"
              aria-hidden
            />
            <b>{cleaner.score.toFixed(1)}</b>
            <span className="text-muted">
              {t("reviewsCount", { count: cleaner.reviews })} ·{" "}
              {t("career", { years: cleaner.years })}
            </span>
          </p>
        </div>
        {/* 금액은 숨기지 않고 처음부터 오른쪽 위에. 숫자 폭을 고정(tabular-nums)해 카드끼리 자리가 맞습니다 */}
        <div className="shrink-0 text-right">
          <p className="text-xs text-muted">{t("gstIncluded")}</p>
          <p className="text-[22px] font-bold leading-tight tracking-tight tabular-nums">
            {formatAud(format, quote.price)}
          </p>
        </div>
      </div>

      {/* 2) 후기 사진 줄: 사진이 있는 클리너만. 아직 실제 사진이 없어 회색 칸으로 자리만 잡습니다 */}
      {cleaner.reviewPhotos > 0 && (
        <div className="relative mt-3 grid grid-cols-3 gap-1">
          {[0, 1, 2].map((i) => (
            <div key={i} className="aspect-[4/3] rounded-tag bg-surface-2" />
          ))}
          <span className="absolute bottom-1.5 right-1.5 rounded-tag bg-background px-1.5 py-0.5 text-xs font-semibold">
            {t("reviewPhotos", { count: cleaner.reviewPhotos })}
          </span>
        </div>
      )}

      {/* 3) 포함 항목 + 언어 */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {quote.includes.map((s) => (
          <StatusTag key={s} tone="neutral">
            {t(`types.${s}`)}
          </StatusTag>
        ))}
        <StatusTag>{t(`language.${quote.language}`)}</StatusTag>
      </div>

      {/* 4) 클리너가 직접 쓴 메모 */}
      <p className="mt-2 text-sm text-muted">{quote.note}</p>
    </Box>
  );
}

// 호주 달러를 "$420"처럼 표시 (기본값 "A$420" 대신 narrowSymbol)
export function formatAud(
  format: ReturnType<typeof useFormatter>,
  amount: number,
) {
  return format.number(amount, {
    style: "currency",
    currency: "AUD",
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  });
}
