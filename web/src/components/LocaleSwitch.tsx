"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setLocale } from "@/i18n/actions";

// "use client" = 브라우저에서 실행되는 컴포넌트 (클릭 같은 동작이 필요할 때 붙입니다).
export default function LocaleSwitch() {
  const current = useLocale();
  const t = useTranslations("locale");
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function change(next: "ko" | "en") {
    startTransition(async () => {
      await setLocale(next);
      router.refresh(); // 서버에서 화면을 새 언어로 다시 그림
    });
  }

  return (
    <div className="flex gap-1 text-sm" aria-busy={pending}>
      {(["ko", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => change(l)}
          // 알약 모양 칩. 지금 언어만 파란색 (DESIGN.md "칩")
          className={`h-8 rounded-pill px-3 font-semibold transition-colors ${
            current === l ? "bg-accent-soft text-cta" : "text-muted"
          }`}
        >
          {t(l)}
        </button>
      ))}
    </div>
  );
}
