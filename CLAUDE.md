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

## 완료 조건 (하네스)
작업은 `node scripts/verify.mjs`가 통과해야 끝난 것이다. 자세한 구조는 `docs/HARNESS.md`.
- 파일을 고칠 때마다 hook이 그 파일을 검사한다(eslint, 디자인 규칙, Java 컴파일). 실패 메시지가 오면 바로 고친다.
- 작업을 끝내려 하면 Stop hook이 verify를 돌린다. 실패하면 로그를 보고 고친 뒤 다시 끝낸다.
- 검사를 끄거나, 테스트를 지우거나 건너뛰어서 통과시키지 않는다.

## 계약 (영역 사이를 잇는 파일)
- API를 바꾸면: 백엔드 테스트가 `contracts/openapi.json`을 다시 쓰고, `npm run gen:api`가 `web/src/api/schema.d.ts`를 다시 만든다. 두 파일 모두 커밋한다. 직접 고치지 않는다.
- 프론트는 API 타입을 손으로 쓰지 않고 `web/src/lib/api.ts`의 `api` 클라이언트와 생성 타입을 쓴다.
- 응답 DTO는 이름을 `...Response`로 끝낸다(모든 필드가 필수로 계약에 실린다). 오류는 `ApiException(status, "CODE")`로 던지고, 화면 문구는 `auth.errors.CODE` 같은 i18n 키로 둔다.
- 새 기능에는 `AuthFlowTest`처럼 HTTP 흐름 테스트를 같이 쓴다.

## 백엔드 구조 규칙 (ArchitectureTest가 강제)
- 컨트롤러는 Repository를 직접 쓰지 않고 Service를 거친다.
- 컨트롤러는 엔티티를 직접 다루지 않고 DTO(record)로 주고받는다.

## 프로젝트 스킬 (`.claude/skills/`, 도입 배경은 `docs/ECC-ADOPTION.md`)
- 기획: `cm-product-brief` · 데이터: `cm-funnel-analysis` (지표 정의는 `docs/product/METRICS.md`) · 마케팅: `cm-community-marketing`
- 운영 자동화: `cm-ops-automation` · 백엔드 TDD: `cm-springboot-tdd` · 스킬 만들기·평가: `cm-skill-eval`
- 스킬을 고치면 `evals.json`도 고치고, 출처·수정 내역을 `## 출처`에 남긴다.

## 실행
- 웹: `cd web && npm install && npm run dev` → http://localhost:3000
- API: IntelliJ로 `api` 폴더를 Gradle 프로젝트로 열고 `ApiApplication`을 실행 → http://localhost:8080/api/health  (터미널: `cd api && ./gradlew bootRun`, Windows는 `gradlew.bat bootRun`)
- Postgres로 실행: `docker compose up -d db` 후 Active profiles에 `local`
- 전체를 컨테이너로: `docker compose up --build` (DB + API + 웹)

## 개발 순서
1. 기반: 회원가입·로그인, 역할(고객/클리너/관리자), DB, 랜딩·마이페이지
2. 핵심 흐름: 견적 요청서(6단계) → 클리너 견적 제출 → 고객 견적 비교·선택
3. 예약·운영: 예약 확정, 수동 입금 확인, 완료 확인, 문제 접수, 관리자 화면
4. 마무리: 후기, 알림 이메일, 약관·개인정보 문구, 배포
