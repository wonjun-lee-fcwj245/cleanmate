import { useFormatter, useTranslations } from "next-intl";
import type { Quote } from "@/lib/preview-data";
import Avatar from "./Avatar";
import Rating from "./Rating";
import StatusTag from "./StatusTag";

// 견적 카드 (고객 견적 비교). DESIGN.md "견적 카드"
// 카드 전체가 "고르기" 버튼입니다. 카드 안에 따로 버튼을 두지 않고,
// 예약은 화면 아래 고정 바의 파란 버튼 하나로 합니다 (한 화면에 채움 버튼은 하나).
export default function QuoteCard({
  quote,
  selected = false,
}: {
  quote: Quote;
  selected?: boolean;
}) {
  const t = useTranslations("service");
  const format = useFormatter(); // 숫자를 언어에 맞게 바꿔 주는 도구
  const { cleaner } = quote;

  return (
    <button
      type="button"
      aria-pressed={selected}
      // 선택되면 테두리를 2px로 두껍게. 두꺼워진 만큼 안쪽 여백을 1px 줄여 내용이 흔들리지 않게 합니다.
      className={`relative w-full rounded-card bg-background text-left ${
        selected ? "border-2 border-cta p-[15px]" : "border border-line p-4"
      }`}
    >
      {selected && (
        <span className="absolute right-3 top-3">
          <StatusTag>{t("selected")}</StatusTag>
        </span>
      )}
      <div className="flex items-center gap-3">
        <Avatar name={cleaner.name} />
        <div className="min-w-0">
          <p className="truncate font-semibold">{cleaner.name}</p>
          <Rating
            score={cleaner.score}
            reviews={cleaner.reviews}
            careerLabel={t("career", { years: cleaner.years })}
          />
        </div>
      </div>

      {/* 금액: 파란색이 아니라 진한 글자로 (파랑은 "누를 수 있음" 신호) */}
      <p className="mt-3 text-xs text-muted">{t("totalQuote")}</p>
      <p className="text-xl font-bold">{formatAud(format, quote.price)}</p>

      <div className="mt-2 flex flex-wrap gap-1.5">
        {quote.includes.map((s) => (
          <StatusTag key={s} tone="neutral">
            {t(`types.${s}`)}
          </StatusTag>
        ))}
        <StatusTag>{t(`language.${quote.language}`)}</StatusTag>
      </div>
      <p className="mt-2 text-sm text-muted">{quote.note}</p>
    </button>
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
