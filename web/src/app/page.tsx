import CustomerHome from "@/components/home/CustomerHome";
import Landing from "@/components/home/Landing";
import { getCurrentUser } from "@/lib/session";

// page.tsx = 주소 "/" (첫 화면). 파일 위치가 곧 주소입니다.
// 같은 주소라도 로그인 여부에 따라 다른 화면을 보여 줍니다 (프로토타입과 같은 흐름).
//  - 로그인 전: 랜딩(C-01)
//  - 고객으로 로그인: 고객 홈(U-01)
//  - 클리너·관리자: 각자의 홈이 아직 없어서 랜딩을 보여 줍니다 (P-02, A-01에서 바꿀 예정)
export default async function Home() {
  const user = await getCurrentUser(); // 로그인했으면 사용자 정보, 아니면 null
  if (user?.role === "CUSTOMER") return <CustomerHome />;
  return <Landing loggedIn={!!user} />;
}
