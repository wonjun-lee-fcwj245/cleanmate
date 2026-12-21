import { useFormatter, useTranslations } from "next-intl";
import type { Quote } from "@/lib/preview-data";
import Avatar from "./Avatar";
import Rating from "./Rating";
import StatusTag from "./StatusTag";

// 견적 카드 (고객 견적 비교). DESIGN.md "견적 카드"
// 카드 안에는 파란 채움 버튼을 두지 않습니다. 카드를 눌러 고르고,
// 화면 아래 고정 바의 버튼 하나로 예약합니다(한 화면에 채움 버튼은 하나).
export default function QuoteCard({ quote, selected = false }: { quote: Quote; selected?: boolean }) {
  const t = useTranslations("service");
  const format = useFormatter(); // 숫자·날짜를 언어에 맞게 바꿔 주는 도구. 호주 달러는 "AU$" 대신 "$"로 표시(narrowSymbol)
  const { cleaner } = quote;

  return (
    <article
      className={`rounded-card bg-background p-4 ${
        selected ? "border-2 border-cta" : "border border-line"
      }`}
    >
      <div className="flex items-center gap-3">
        <Avatar name={cleaner.name} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{cleaner.name}</p>
          <Rating score={cleaner.score} reviews={cleaner.reviews} careerLabel={t("career", { years: cleaner.years })} />
        </div>
        {selected && <StatusTag>{t("selected")}</StatusTag>}
      </div>

      {/* 금액: 파란색이 아니라 진한 글자로 (파랑은 "누를 수 있음" 신호) */}
      <div className="mt-4 flex items-end justify-between">
        <div>
          <p className="text-xs text-muted">{t("totalQuote")}</p>
          <p className="text-xl font-bold">
            {format.number(quote.price, { style: "currency", currency: "AUD", currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 })}
          </p>
        </div>
        <p className="text-sm text-muted">
          {t("available", { date: format.dateTime(new Date(quote.firstAvailable), { month: "short", day: "numeric" }) })}
        </p>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {quote.includes.map((s) => (
          <StatusTag key={s} tone="closed">
            {t(`types.${s}`)}
          </StatusTag>
        ))}
      </div>

      <button className="mt-4 h-11 w-full rounded-card border border-line text-sm font-semibold active:bg-surface-2">
        {t("viewProfile")}
      </button>
    </article>
  );
}
