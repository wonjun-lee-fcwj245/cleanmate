# CleanMate (가칭) — Claude Code 작업 규칙

시드니 한인 커뮤니티 중심 청소 견적 비교 마켓플레이스. 고객이 견적을 요청하면 여러 클리너가 견적을 제출하고, 고객이 비교·선택해 예약한다. 초기에는 관리자가 수동 운영(입금 확인·정산 등).

## 구조
- `web/` — Next.js (App Router, TypeScript, Tailwind v4). 화면.
- `api/` — Spring Boot 3 / Java 21 / Gradle. REST API + DB.
- `docs/MVP.md` — 만들 화면 범위(필수 35 / 보류 3). 보류 화면은 만들지 않는다.
- `docs/DESIGN.md` — 디자인 규칙. 화면을 만들 때 반드시 따른다.

## 작업 원칙
- 한 번에 한 화면/기능씩, 작게 만들고 실행해서 확인한다.
- 사용자(대표님)는 프론트·백엔드 원리를 배우는 중이다. 코드 변경 시 "왜 이렇게 하는지"를 짧게 설명한다.
- UI 문구는 하드코딩하지 말고 i18n 메시지(`web/messages/ko.json`, `en.json`)에 넣는다. 한국어/영어 둘 다 채운다.
- 색·모서리 값은 직접 쓰지 말고 `web/src/app/globals.css`의 토큰(bg-cta, rounded-card 등)을 쓴다.
- 이모지는 UI에 쓰지 않는다.
- 비밀번호·키는 코드에 넣지 않고 환경변수(`.env`, git 제외)로 둔다.

## 실행
- 웹: `cd web && npm install && npm run dev` → http://localhost:3000
- API: IntelliJ로 `api` 폴더를 Gradle 프로젝트로 열고 `ApiApplication`을 실행 → http://localhost:8080/api/health  (터미널은 Gradle 설치 시 `cd api && gradle bootRun`)

## 개발 순서
1. 기반: 회원가입·로그인, 역할(고객/클리너/관리자), DB, 랜딩·마이페이지
2. 핵심 흐름: 견적 요청서(6단계) → 클리너 견적 제출 → 고객 견적 비교·선택
3. 예약·운영: 예약 확정, 수동 입금 확인, 완료 확인, 문제 접수, 관리자 화면
4. 마무리: 후기, 알림 이메일, 약관·개인정보 문구, 배포
