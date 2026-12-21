# 하네스 구조 (v0)

하네스 = 에이전트(Claude Code)가 혼자 작업해도 결과가 맞는지 **시스템이 확인해 주는 틀**.
사람이 리뷰에서 매번 잡던 것을 기계가 잡게 만들고, 에이전트가 그 결과를 보고 스스로 고치게 한다.

## 1. 영역을 잇는 계약 파일

```
기획  docs/MVP.md, 기획 문서            (다음 단계: docs/specs/<화면ID>.md)
  │
디자인 docs/DESIGN.md ── web/src/app/globals.css 토큰 ── scripts/check-design-tokens.mjs 가 강제
  │
백엔드 api/ ── 테스트 실행 시 contracts/openapi.json 생성 (계약서)
  │
프론트 web/ ── npm run gen:api → web/src/api/schema.d.ts → api 클라이언트 타입
  │
인프라 docker-compose.yml, api/Dockerfile, web/Dockerfile, .github/workflows/ci.yml
```

백엔드에서 `UserResponse.name`을 `fullName`으로 바꾸면 무슨 일이 생기나?
1. 백엔드 테스트가 새 계약서를 쓴다.
2. 프론트 타입이 다시 생성된다.
3. `me/page.tsx`의 `user.name`이 타입 오류가 된다 → verify 실패.
사람이 기억하지 않아도 어긋남이 드러난다. 이게 "연결"이다.

## 2. 검증 관문 (안쪽에서 바깥쪽으로)

| 관문 | 언제 | 무엇을 | 파일 |
|---|---|---|---|
| 파일 hook | Claude가 파일을 고칠 때마다 | 그 파일만 eslint·디자인 규칙·Java 컴파일 | `scripts/hooks/post-edit.mjs` |
| 완료 hook | Claude가 작업을 끝내려 할 때 | verify 전체. 실패하면 못 끝내고 고치러 돌아감(최대 3회) | `scripts/hooks/on-stop.mjs` |
| verify | 사람·Claude·CI 모두 | 백엔드 테스트 → 계약 생성 → 타입 생성 → lint → 타입체크 → 디자인 → i18n 짝 → 스킬 형식 | `scripts/verify.mjs` |
| CI | PR마다 | verify + 프로덕션 빌드 + 계약 최신 여부 + Docker로 Postgres·API·웹 실제 실행 | `.github/workflows/ci.yml` |

hook 설정은 `.claude/settings.json`에 있다. Windows에서도 돌도록 모두 Node 스크립트로 썼다.

## 3. 백엔드 테스트가 지키는 것
- `AuthFlowTest`: 가입·로그인·내 정보·중복 이메일·관리자 가입 차단·잘못된 토큰·입력 검증
- `ArchitectureTest`: 컨트롤러 → Repository 직접 호출 금지, 엔티티 직접 노출 금지
- `OpenApiContractTest`: 계약서 생성

## 4. 다음 단계 (오케스트레이션)
1. `docs/specs/` 스펙 템플릿 + Playwright E2E (QA 관문)
2. 역할별 서브에이전트 `.claude/agents/` (기획·백엔드·프론트·QA·리뷰)
3. `/feature <화면ID>` 명령: 스펙 → 백엔드 → 계약 → 프론트 → E2E → PR 을 순서대로 실행
4. 측정: 기능당 자가 수정 횟수, 소요 시간, CI 통과율 → 포트폴리오 지표

## 5. 스킬 평가 (ECC 도입, `docs/ECC-ADOPTION.md`)
- `scripts/check-i18n.mjs`: ko/en 키·빈 값·변수 짝. verify에 포함.
- `scripts/skills/run-evals.mjs --lint`: `.claude/skills` 형식·출처·평가 케이스 존재. verify(전체)에 포함.
- `scripts/skills/run-evals.mjs --run --k 3`: 스킬 행동 평가(pass@k, pass^k). 토큰을 쓰므로 수동 실행.
