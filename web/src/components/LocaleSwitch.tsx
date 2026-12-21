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

  // 프로토타입처럼 "KO · EN" 글자로 표시하고, 지금 언어만 진하게 보여 줍니다.
  return (
    <div className="flex items-center text-sm" aria-busy={pending}>
      {(["ko", "en"] as const).map((l, i) => (
        <span key={l} className="flex items-center">
          {i > 0 && (
            <span className="px-0.5 text-subtle" aria-hidden>
              ·
            </span>
          )}
          <button
            onClick={() => change(l)}
            aria-pressed={current === l}
            className={`min-h-11 px-1 ${current === l ? "font-semibold text-foreground" : "text-muted"}`}
          >
            {t(`short.${l}`)}
          </button>
        </span>
      ))}
    </div>
  );
}
