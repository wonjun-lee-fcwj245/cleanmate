import { cookies } from "next/headers";
import { API_URL, type User } from "./api";

// 로그인한 사용자를 알아내는 함수. (서버 컴포넌트에서 호출)
// 1) 쿠키에서 토큰을 꺼내고  2) 백엔드 /api/me 에 토큰을 붙여 물어보고  3) 사용자 정보를 돌려줍니다.
// 토큰이 없거나 만료되었으면 null.
export async function getCurrentUser(): Promise<User | null> {
  const token = (await cookies()).get("token")?.value;
  if (!token) return null;

  try {
    const res = await fetch(`${API_URL}/api/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as User;
  } catch {
    return null; // 백엔드가 꺼져 있는 경우 등
  }
}
