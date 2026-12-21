import { ChevronLeft } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import Button from "@/components/Button";
import QuoteCard, {
  formatAud,
  type Highlight,
} from "@/components/ui/QuoteCard";
import { quotes } from "@/lib/preview-data";

// 주소 /preview : 견적 비교 화면(U-04)의 "모양만" 미리 보는 화면입니다. 프로토타입의 견적 비교와 같은 배치.
// 데이터는 lib/preview-data.ts의 가짜 값이고, 버튼을 눌러도 아무 일도 일어나지 않습니다.
// 실제 U-04를 만들 때 이 배치와 QuoteCard 부품을 그대로 가져다 씁니다.
export default async function PreviewPage() {
  const t = await getTranslations("preview");
  const ts = await getTranslations("service");
  const format = await getFormatter();
  const picked = quotes[0]; // 미리보기에서는 첫 견적을 고른 상태로 보여 줍니다
  const extras = picked.includes.map((s) => ts(`types.${s}`)).join(", ");

  // 견적끼리 비교해 "가장 저렴", "평점 최고"를 하나씩만 붙입니다. 모든 카드가 똑같아 보이지 않도록,
  // 그리고 고객이 무엇을 기준으로 고를지 바로 보이도록 하기 위함입니다.
  const cheapestId = [...quotes].sort((a, b) => a.price - b.price)[0].id;
  const topRatedId = [...quotes].sort(
    (a, b) => b.cleaner.score - a.cleaner.score,
  )[0].id;
  const highlightOf = (id: number): Highlight | undefined =>
    id === cheapestId ? "cheapest" : id === topRatedId ? "topRated" : undefined;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col">
      {/* 하위 화면 상단 바: 뒤로 버튼 + 제목 */}
      <header className="flex h-14 shrink-0 items-center gap-2 px-3">
        <button
          type="button"
          aria-label={t("back")}
          className="flex size-11 items-center justify-center"
        >
          <ChevronLeft size={22} aria-hidden />
        </button>
        <span className="font-semibold">{t("compareTitle")}</span>
      </header>

      {/* 비교 화면 바탕은 canvas, 그 위에 흰 견적 카드 */}
      <main className="flex flex-1 flex-col gap-3 bg-canvas px-5 pb-6 pt-2">
        <p className="text-sm text-muted">{t("compareHint", { extras })}</p>
        {quotes.map((q) => (
          <QuoteCard
            key={q.id}
            quote={q}
            selected={q.id === picked.id}
            highlight={highlightOf(q.id)}
          />
        ))}
      </main>

      {/* 하단 고정 바: 고른 견적 요약 + 이 화면의 유일한 파란 버튼 */}
      <footer className="sticky bottom-0 flex items-center gap-4 bg-background px-5 pb-[calc(20px+env(safe-area-inset-bottom))] pt-3 shadow-float">
        <span className="shrink-0">
          <span className="block text-xs text-muted">
            {picked.cleaner.name}
          </span>
          <b className="text-lg tabular-nums">
            {formatAud(format, picked.price)}
          </b>
        </span>
        <Button>{t("book")}</Button>
      </footer>
    </div>
  );
}
