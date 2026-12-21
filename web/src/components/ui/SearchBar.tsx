import { Search } from "lucide-react";

// 알약 모양 검색창. 회색으로 채우고 테두리는 없습니다. DESIGN.md "검색창"
// 프로토타입처럼 누르면 견적 요청서로 넘어가는 "버튼"입니다. 요청서 화면(U-02)이 생기면 onClick/링크를 연결합니다.
export default function SearchBar({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="flex h-12 w-full items-center gap-2 rounded-pill bg-surface-2 px-4 text-left text-[15px] text-muted"
    >
      <Search size={18} className="shrink-0 text-subtle" aria-hidden />
      {label}
    </button>
  );
}
