import type { ReactNode } from "react";

// 알약 모양 칩 (필터·선택). DESIGN.md "4. 부품 > 칩"
// selected면 파란 테두리 + 옅은 파란 바탕, 아니면 흰 바탕 + 회색 테두리.
export default function Chip({ selected = false, children }: { selected?: boolean; children: ReactNode }) {
  return (
    <span
      className={`inline-flex h-9 shrink-0 items-center rounded-pill border px-3.5 text-sm ${
        selected ? "border-cta bg-accent-soft font-semibold text-cta" : "border-line bg-background font-medium"
      }`}
    >
      {children}
    </span>
  );
}
