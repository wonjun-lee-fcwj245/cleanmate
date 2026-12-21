import { useTranslations } from "next-intl";
import type { Cleaner } from "@/lib/preview-data";
import Rating from "./Rating";

// 클리너 카드 (추천·찾기 목록). DESIGN.md "클리너 카드" 순서를 그대로 따릅니다:
// 1) 서비스 분류  2) 이름  3) 평점 줄  4) 작업 사진 줄
export default function CleanerCard({ cleaner }: { cleaner: Cleaner }) {
  const t = useTranslations("service");
  return (
    <article className="w-[280px] shrink-0 rounded-card border border-line bg-background p-4">
      <p className="text-xs text-muted">{cleaner.services.map((s) => t(`types.${s}`)).join(" · ")}</p>
      <h3 className="mt-1 font-bold">{cleaner.name}</h3>
      <div className="mt-1">
        <Rating score={cleaner.score} reviews={cleaner.reviews} careerLabel={t("career", { years: cleaner.years })} />
      </div>
      {/* 사진이 아직 없으니 회색 빈 칸(surface-2)으로 자리만 잡습니다 */}
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="relative aspect-square rounded-tag bg-surface-2">
            {i === 0 && (
              <span className="absolute left-1.5 top-1.5 whitespace-nowrap rounded-tag bg-background px-1.5 py-0.5 text-xs font-medium">
                {t("photoLabel")}
              </span>
            )}
          </div>
        ))}
      </div>
    </article>
  );
}
