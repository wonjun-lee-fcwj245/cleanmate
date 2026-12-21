import { Star } from "lucide-react";

// 평점 줄: 별 + 평점 + (후기 수) + · 경력 N년. 클리너 카드와 견적 카드에서 같이 씁니다.
// 숫자 뒤 말("경력 N년")은 번역이 필요해서 완성된 글자(careerLabel)로 받습니다.
export default function Rating({
  score,
  reviews,
  careerLabel,
}: {
  score: number;
  reviews: number;
  careerLabel?: string;
}) {
  return (
    <p className="flex items-center gap-1 whitespace-nowrap text-sm">
      <Star size={14} className="fill-star text-star" aria-hidden />
      <span className="font-semibold">{score.toFixed(1)}</span>
      <span className="text-muted">({reviews})</span>
      {careerLabel && <span className="text-muted">· {careerLabel}</span>}
    </p>
  );
}
