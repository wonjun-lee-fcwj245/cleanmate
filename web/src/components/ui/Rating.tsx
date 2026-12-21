import { Star } from "lucide-react";

// 평점 줄: 별 + 평점 + 뒤에 붙는 회색 설명. 클리너 카드·견적 카드·후기 카드에서 같이 씁니다.
// 뒤 설명은 화면마다 달라서(경력, 서비스·지역 등) 완성된 글자(detail)로 받습니다.
export default function Rating({
  score,
  reviews,
  careerLabel,
  detail,
}: {
  score: number;
  reviews?: number;
  careerLabel?: string;
  detail?: string;
}) {
  const rest = [reviews !== undefined ? `(${reviews})` : null, careerLabel]
    .filter(Boolean)
    .join(" · ");
  return (
    <p className="flex items-center gap-1 whitespace-nowrap text-sm">
      <Star size={14} className="fill-star text-star" aria-hidden />
      <b>{score.toFixed(1)}</b>
      {rest && <span className="text-muted">{rest}</span>}
      {detail && <span className="text-muted">· {detail}</span>}
    </p>
  );
}
