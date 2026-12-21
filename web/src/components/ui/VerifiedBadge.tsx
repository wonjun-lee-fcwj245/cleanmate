import { ShieldCheck } from "lucide-react";

// 신원·보험 확인 배지. "신뢰 줄"에서 이름 바로 옆에 붙습니다 (.interface-design/system.md "시그니처")
// 확인되지 않은 클리너에게는 아예 보여 주지 않습니다 (회색 "미확인" 배지는 불안만 키워서).
export default function VerifiedBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-pill bg-accent-soft py-0.5 pl-1.5 pr-2 text-xs font-semibold text-cta">
      <ShieldCheck size={13} strokeWidth={2.4} aria-hidden />
      {label}
    </span>
  );
}
