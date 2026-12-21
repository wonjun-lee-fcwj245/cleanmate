import { useTranslations } from "next-intl";
import type { Cleaner } from "@/lib/preview-data";
import Rating from "./Rating";

// 클리너 카드 (추천·찾기 목록). DESIGN.md "클리너 카드" 순서를 그대로 따릅니다:
// 1) 서비스 분류  2) 이름  3) 평점 줄  4) 작업 사진 3칸
// 폭은 부모가 정합니다 (앱: 가로 스크롤 250px, 웹: 그리드 칸).
export default function CleanerCard({ cleaner }: { cleaner: Cleaner }) {
  const t = useTranslations("service");
  return (
    <article className="rounded-card border border-line bg-background p-4">
      <p className="text-xs text-muted">
        {cleaner.services.map((s) => t(`types.${s}`)).join(" · ")}
      </p>
      <h3 className="font-bold">{cleaner.name}</h3>
      <Rating
        score={cleaner.score}
        reviews={cleaner.reviews}
        careerLabel={t("career", { years: cleaner.years })}
      />
      {/* 사진이 아직 없으니 회색 빈 칸(surface-2)으로 자리만 잡습니다 */}
      <div className="mt-2.5 grid grid-cols-3 gap-1">
        {[0, 1, 2].map((i) => (
          <div key={i} className="aspect-square rounded-tag bg-surface-2" />
        ))}
      </div>
    </article>
  );
}
