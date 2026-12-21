import { useTranslations } from "next-intl";
import type { Review } from "@/lib/preview-data";
import Rating from "./Rating";

// 후기 카드 (홈 "최근 후기"). DESIGN.md "후기 카드"
export default function ReviewCard({ review }: { review: Review }) {
  const t = useTranslations("service");
  return (
    <article className="rounded-card border border-line p-4">
      <Rating
        score={review.score}
        detail={`${t(`types.${review.service}`)} · ${review.suburb}`}
      />
      <p className="mt-1.5 text-sm">{review.body}</p>
      <p className="mt-1.5 text-xs text-muted">
        {t("reviewBy", { name: review.cleanerName })}
      </p>
    </article>
  );
}
