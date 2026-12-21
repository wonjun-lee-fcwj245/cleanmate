import { Search } from "lucide-react";

// 알약 모양 검색창. 회색으로 채우고 테두리는 없습니다. DESIGN.md "검색창"
export default function SearchBar({ placeholder }: { placeholder: string }) {
  return (
    <label className="flex h-12 items-center gap-2 rounded-pill bg-surface-2 px-4">
      <Search size={18} className="text-subtle" aria-hidden />
      <input
        placeholder={placeholder}
        className="w-full bg-transparent outline-none placeholder:text-subtle"
      />
    </label>
  );
}
