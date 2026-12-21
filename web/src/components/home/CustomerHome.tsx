import { getTranslations } from "next-intl/server";
import {
  Building2,
  Grid2x2,
  KeyRound,
  Microwave,
  Package,
  RectangleHorizontal,
  Repeat,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import AppHeader from "@/components/AppHeader";
import BottomTabs from "@/components/BottomTabs";
import CleanerCard from "@/components/ui/CleanerCard";
import ReviewCard from "@/components/ui/ReviewCard";
import SearchBar from "@/components/ui/SearchBar";
import { cleaners, reviews, type ServiceKey } from "@/lib/preview-data";

// 고객 홈(U-01): 로그인한 고객의 첫 화면. DESIGN.md "5. 배치 > 홈 순서"
// 추천 클리너·후기는 아직 API가 없어서 가짜 데이터(lib/preview-data.ts)를 씁니다.
const CATEGORIES: { key: ServiceKey; icon: LucideIcon }[] = [
  { key: "general", icon: Sparkles },
  { key: "moveIn", icon: Package },
  { key: "moveOut", icon: KeyRound },
  { key: "regular", icon: Repeat },
  { key: "office", icon: Building2 },
  { key: "carpet", icon: RectangleHorizontal },
  { key: "window", icon: Grid2x2 },
  { key: "oven", icon: Microwave },
];

export default async function CustomerHome() {
  const t = await getTranslations("home");
  const ts = await getTranslations("service");

  return (
    <>
      <AppHeader active="home" />
      <main className="mx-auto w-full max-w-md flex-1 px-5 pb-8 pt-1 md:max-w-[1120px]">
        <div className="md:max-w-[480px]">
          <SearchBar label={t("searchPlaceholder")} />
        </div>
        {/* 진행 중 요청 배너는 "내 요청" API가 생기면 여기에 넣습니다 (DESIGN.md "진행 중 요청 배너") */}

        {/* 서비스 아이콘: 앱 4열, 웹 8열 */}
        <div className="mt-6 grid grid-cols-4 gap-x-2 gap-y-4 md:grid-cols-8">
          {CATEGORIES.map(({ key, icon: Icon }) => (
            <button
              key={key}
              type="button"
              className="flex flex-col items-center gap-1.5 text-[13px]"
            >
              <span className="flex size-[52px] items-center justify-center rounded-card bg-surface-2">
                <Icon
                  size={24}
                  strokeWidth={1.8}
                  className="text-cta"
                  aria-hidden
                />
              </span>
              {ts(`types.${key}`)}
            </button>
          ))}
        </div>

        <h2 className="mb-3 mt-8 text-lg font-bold">{t("recommended")}</h2>
        {/* 앱: 옆으로 넘기는 줄(카드 폭 250px) / 웹: 자동 채움 그리드 */}
        <div className="-mx-5 flex gap-3 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] md:px-0">
          {cleaners.map((c) => (
            <div key={c.id} className="w-[250px] shrink-0 md:w-auto">
              <CleanerCard cleaner={c} />
            </div>
          ))}
        </div>

        <h2 className="mb-3 mt-8 text-lg font-bold">{t("recentReviews")}</h2>
        <div className="flex flex-col gap-3 md:grid md:grid-cols-2">
          {reviews.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>
      </main>
      <BottomTabs active="home" />
    </>
  );
}
