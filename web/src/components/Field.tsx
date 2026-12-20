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
        className={`w-full rounded-card border bg-background px-3.5 py-3 outline-none focus:border-cta ${
          error ? "border-red-500" : "border-line"
        }`}
      />
      {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
    </label>
  );
}
