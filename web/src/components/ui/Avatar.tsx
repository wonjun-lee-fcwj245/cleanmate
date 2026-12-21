// 원형 프로필 자리. 사진이 아직 없으니 이름 첫 글자를 옅은 파란 원 안에 보여 줍니다.
export default function Avatar({ name, size = 40 }: { name: string; size?: number }) {
  return (
    <span
      style={{ width: size, height: size }}
      className="flex shrink-0 items-center justify-center rounded-pill bg-accent-soft font-bold text-cta"
    >
      {name.slice(0, 1)}
    </span>
  );
}
