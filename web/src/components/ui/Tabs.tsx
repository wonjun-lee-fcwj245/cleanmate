// 탭: 선택된 탭만 진한 글자 + 아래 2px 밑줄. DESIGN.md "탭"
// 지금은 모양만 보여 주는 용도라 클릭 동작은 없습니다. 실제 화면에서 링크나 상태로 바꿉니다.
export default function Tabs({ items, active }: { items: string[]; active: number }) {
  return (
    <div className="flex border-b border-line">
      {items.map((label, i) => (
        <span
          key={label}
          className={`-mb-px flex-1 border-b-2 py-3 text-center font-semibold ${
            i === active ? "border-foreground text-foreground" : "border-transparent text-subtle"
          }`}
        >
          {label}
        </span>
      ))}
    </div>
  );
}
