import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

// 라벨 + 입력칸 + 오류 문구를 묶은 재사용 부품. 로그인·회원가입 등 여러 화면에서 씁니다.
export default function Field({ label, error, ...input }: Props) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      <input
        {...input}
        // 높이 52px, 힌트 글자는 subtle, 포커스 시 파란 테두리 (DESIGN.md "입력칸")
        className={`h-[52px] w-full rounded-card border bg-background px-3.5 outline-none transition-colors placeholder:text-subtle focus:border-cta ${
          error ? "border-danger" : "border-line"
        }`}
      />
      {error && (
        <span className="mt-1.5 block text-sm text-danger">{error}</span>
      )}
    </label>
  );
}
