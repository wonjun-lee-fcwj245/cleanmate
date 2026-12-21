import type { ReactNode } from "react";

// 작은 상태 배지. 색 조합은 DESIGN.md "상태 태그" 표를 그대로 옮겼습니다.
// tone 이름만 넘기면 알맞은 색이 붙도록 해서, 화면마다 색을 고르지 않게 합니다.
export type Tone = "active" | "neutral" | "closed" | "done" | "problem";

const tones: Record<Tone, string> = {
  active: "bg-accent-soft text-cta",
  neutral: "bg-surface-2 text-foreground", // 포함 항목
  closed: "bg-surface-2 text-muted",
  done: "bg-surface-2 text-success",
  problem: "bg-surface-2 text-danger",
};

export default function StatusTag({
  tone = "active",
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-tag px-2 py-0.5 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
