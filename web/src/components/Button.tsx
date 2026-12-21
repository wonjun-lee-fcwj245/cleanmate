import type { ButtonHTMLAttributes } from "react";

// 버튼 종류. DESIGN.md "4. 부품 > 버튼" 표와 같은 이름을 씁니다.
// primary: 화면에서 가장 중요한 행동 하나 (파란 채움)
// secondary: 그 밖의 행동 (흰 바탕 + 회색 테두리)
// ghost: 글자만 있는 가벼운 버튼 (파란 글자)
// quiet: 글자만 있는 더 약한 버튼 (회색 글자, 예: 로그아웃)
type Variant = "primary" | "secondary" | "ghost" | "quiet";

// 크기까지 종류별로 정합니다: 주요 버튼 52px, 보조 버튼 48px (프로토타입 기준)
const styles: Record<Variant, string> = {
  primary: "h-[52px] w-full bg-cta text-on-cta active:bg-cta-pressed",
  secondary:
    "h-12 w-full border border-line bg-background text-[15px] text-foreground active:bg-surface-2",
  ghost: "min-h-11 px-1 text-sm text-cta",
  quiet: "min-h-11 px-1 text-sm text-muted",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant };

// 같은 버튼 모양을 화면마다 복사하지 않도록 한 곳에 모은 부품입니다.
// 모양을 바꾸고 싶으면 여기만 고치면 모든 화면의 버튼이 함께 바뀝니다.
export default function Button({
  variant = "primary",
  className = "",
  ...rest
}: Props) {
  return (
    <button
      {...rest}
      className={`rounded-card font-semibold transition-colors disabled:opacity-50 ${styles[variant]} ${className}`}
    />
  );
}
