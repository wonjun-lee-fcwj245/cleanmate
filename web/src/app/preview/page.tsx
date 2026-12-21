import { getTranslations } from "next-intl/server";
import Button from "@/components/Button";
import Chip from "@/components/ui/Chip";
import CleanerCard from "@/components/ui/CleanerCard";
import QuoteCard from "@/components/ui/QuoteCard";
import SearchBar from "@/components/ui/SearchBar";
import StatusTag from "@/components/ui/StatusTag";
import Tabs from "@/components/ui/Tabs";
import { cleaners, quotes, type ServiceKey } from "@/lib/preview-data";

// 주소 /preview : 서비스 화면(클리너 찾기, 견적 비교)의 "모양만" 미리 보는 화면입니다.
// 버튼은 눌러도 아무 일도 일어나지 않고, 데이터는 lib/preview-data.ts의 가짜 값입니다.
// 여기서 만든 부품(components/ui)을 실제 화면(U-04, U-10)에서 그대로 가져다 씁니다.
const FILTERS: ServiceKey[] = ["moveOut", "moveIn", "regular", "carpet"];

export default async function PreviewPage() {
  const t = await getTranslations("preview");
  const ts = await getTranslations("service");

  return (
    <div className="flex flex-1 flex-col pb-28">
      <header className="mx-auto w-full max-w-md px-5 pt-8">
        <h1 className="text-[22px] font-bold">{t("title")}</h1>
        <p className="mt-1 text-sm text-muted">{t("note")}</p>
      </header>

      {/* ---------- 1. 클리너 찾기 (U-10) ---------- */}
      <section className="mx-auto w-full max-w-md pt-8">
        <div className="px-5">
          <h2 className="mb-3 text-lg font-bold">{t("findTitle")}</h2>
          <SearchBar placeholder={t("searchPlaceholder")} />
        </div>
        {/* 가로로 넘기는 칩 줄: 넘칠 때 옆으로 스크롤 */}
        <div className="mt-3 flex gap-2 overflow-x-auto px-5">
          <Chip selected>{t("all")}</Chip>
          {FILTERS.map((f) => (
            <Chip key={f}>{ts(`types.${f}`)}</Chip>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between px-5">
          <h3 className="text-lg font-bold">{t("recommended")}</h3>
          <span className="text-sm font-semibold text-muted">{t("more")}</span>
        </div>
        {/* 마지막 카드가 반쯤 보이도록 해서 "더 있음"을 알립니다 (DESIGN.md 5. 배치) */}
        <div className="mt-3 flex gap-3 overflow-x-auto px-5 pb-1">
          {cleaners.map((c) => (
            <CleanerCard key={c.id} cleaner={c} />
          ))}
        </div>
      </section>

      {/* ---------- 2. 견적 비교 (U-04) : 회색 바탕 위 흰 카드 ---------- */}
      <section className="mt-10 bg-canvas">
        <div className="mx-auto w-full max-w-md px-5 py-8">
          <h2 className="mb-3 text-lg font-bold">{t("compareTitle")}</h2>

          {/* 내 요청 요약 */}
          <div className="rounded-card border border-line bg-background p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="font-semibold">{t("requestTitle")}</p>
              <StatusTag>{t("quotesArrived")}</StatusTag>
            </div>
            <p className="mt-1 text-sm text-muted">{t("requestMeta")}</p>
          </div>

          <div className="mt-4 rounded-card bg-background">
            <Tabs items={[t("tabQuotes"), t("tabRequest")]} active={0} />
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto">
            <Chip selected>{t("sortRecommended")}</Chip>
            <Chip>{t("sortPrice")}</Chip>
            <Chip>{t("sortRating")}</Chip>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            {quotes.map((q, i) => (
              <QuoteCard key={q.id} quote={q} selected={i === 0} />
            ))}
          </div>

          {/* 상태 태그 4종 모아 보기 */}
          <h3 className="mb-3 mt-8 font-semibold">{t("tagsTitle")}</h3>
          <div className="flex flex-wrap gap-2">
            <StatusTag tone="active">{t("tagActive")}</StatusTag>
            <StatusTag tone="closed">{t("tagClosed")}</StatusTag>
            <StatusTag tone="done">{t("tagDone")}</StatusTag>
            <StatusTag tone="problem">{t("tagProblem")}</StatusTag>
          </div>
        </div>
      </section>

      {/* 하단 고정 바: 화면의 유일한 파란 채움 버튼. 떠 있는 요소라 shadow-float 사용 */}
      <div className="fixed inset-x-0 bottom-0 bg-background shadow-float">
        <div className="mx-auto w-full max-w-md px-5 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3">
          <Button>{t("book")}</Button>
        </div>
      </div>
    </div>
  );
}
