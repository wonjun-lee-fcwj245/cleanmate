# ECC 도입안: 골라서, 고쳐서, 재서 쓴다

대상: [everything-claude-code](https://github.com/affaan-m/everything-claude-code) (ECC, MIT 라이선스)
확인 시점: 2026-12-21, 커밋 `6dbeeef` 기준 스킬 329개, 에이전트 72개, 슬래시 명령 99개, 훅 30개

## 결론
- **플러그인을 통째로 설치하지 않는다.** 쓸 만한 스킬 6개를 골라 CleanMate에 맞게 고친 버전을 `.claude/skills/`에 둔다.
- 고친 스킬마다 `## 출처`에 원본과 **무엇을 왜 바꿨는지**를 남긴다. 이 기록이 그대로 학습 노트이자 포트폴리오다.
- 스킬도 코드처럼 검사·평가한다: 형식 검사는 `verify`에 들어가고, 행동 평가는 `run-evals.mjs`로 pass@k·pass^k를 잰다.
- 스킬 문장보다 **스크립트**를 우선한다. 계산과 검사는 매번 같은 답을 내야 하므로 `check-i18n.mjs`, `funnel.mjs`처럼 코드로 만든다.

## 왜 통째로 설치하지 않나
| 이유 | 근거 |
|---|---|
| 하네스와 겹친다 | ECC 훅 30개 중 Stop 훅만 8개. 우리 Stop 훅(verify 실행)과 같은 시점에 돌면 느려지고 실패 원인을 찾기 어렵다 |
| 컨텍스트를 먹는다 | 스킬 329개의 설명이 매 세션 후보로 올라온다. 대부분(Rust, Flutter, 의료, 네트워크 장비 등) 우리와 무관 |
| 가정이 다르다 | 예: `springboot-tdd`는 Maven·Testcontainers·JaCoCo 80%를 가정. 우리는 Gradle·H2이고 그 도구는 아직 없다. `marketing-campaign`의 채널은 X·LinkedIn·이메일인데 우리 고객은 한인 커뮤니티에 있다 |
| 배우기 어렵다 | 남이 만든 것을 켜기만 하면 무엇이 왜 동작하는지 모른다. 고쳐 봐야 안다 |

원본 전체를 둘러보고 싶으면 개인 Claude Code에서만 설치한다(저장소 설정에는 넣지 않음):
`/plugin marketplace add https://github.com/affaan-m/ECC` → `/plugin install ecc@ecc`

## 영역별로 고른 것

| 영역 | 우리 스킬 / 도구 | ECC 원본 | 한 줄 요약 |
|---|---|---|---|
| 기획(PM) | `cm-product-brief` | product-lens | 양면 시장(고객/클리너) 질문표, 운영 부담 질문, 공급 우선 ICE 보정 |
| 데이터(PM) | `cm-funnel-analysis` + `scripts/analytics/` + `docs/product/METRICS.md` | metric-reconciliation, dashboard-builder (아이디어만) | ECC에 마켓플레이스 퍼널 분석이 없어 새로 만듦. 이벤트 형식, 퍼널·세그먼트·공급·코호트 분석 스크립트 |
| 마케팅 | `cm-community-marketing` | marketing-campaign, marketing-agent, brand-voice | 채널을 한인 커뮤니티로, 클리너 모집 캠페인, UTM ↔ 분석 `channel` 연결, 호주 소비자법 검토 |
| 운영 자동화(AX) | `cm-ops-automation` | automation-audit-ops | 대상을 "도구 목록" → "관리자 손작업"으로. 점수 공식, 돈이 오가는 단계는 사람 승인 유지 |
| 개발(백엔드) | `cm-springboot-tdd` | springboot-tdd | Gradle·H2·흐름 테스트 우선, `@MockBean` → `@MockitoBean`, 마켓플레이스 권한 테스트 |
| 개발(프론트) | `scripts/check-i18n.mjs` (verify에 연결) | i18n-sync | 스킬 대신 검사 스크립트로: ko/en 키·빈 값·변수 짝 |
| AI 엔지니어링 | `cm-skill-eval` + `scripts/skills/run-evals.mjs` | eval-harness, skill-comply | 체크리스트 → `evals.json` + 자동 실행·채점, pass@k·pass^k |

## 다음에 가져올 후보 (필요해질 때)
| 시점 | ECC 스킬 | 쓸 곳 |
|---|---|---|
| 견적 요청서 만들 때 | `jpa-patterns`, `postgres-patterns` | 요청·견적·예약 테이블 설계, 인덱스 |
| 로그인 이후 보안 점검 | `springboot-security`, `security-review` | 남의 데이터 접근, JWT, 입력 검증 |
| QA 관문 (하네스 다음 단계) | `e2e-testing`, `browser-qa` | Playwright E2E |
| 랜딩 공개 전 | `seo`, `frontend-a11y` | 검색 노출, 접근성 |
| 시장 조사 | `market-research`, `competitive-platform-analysis` | 시드니 청소 앱·커뮤니티 구인 글 비교 |
| 콘텐츠가 쌓이면 | `brand-voice`, `content-engine` | 실제 게시글에서 말투 프로필 추출 |
| 습관화 | `growth-log`, `continuous-learning-v2` | 작업에서 배운 규칙을 스킬로 승격 |
가져올 때는 `cm-skill-eval`의 절차를 따른다: 평가 먼저 → 고치기 → 출처 기록.

## 이번에 만든 것
```
.claude/skills/
  cm-product-brief/       SKILL.md, evals.json
  cm-funnel-analysis/     SKILL.md, evals.json
  cm-community-marketing/ SKILL.md, evals.json
  cm-ops-automation/      SKILL.md, evals.json
  cm-springboot-tdd/      SKILL.md, evals.json
  cm-skill-eval/          SKILL.md, evals.json
scripts/
  check-i18n.mjs              ko/en 번역 짝 검사 (verify에 추가)
  analytics/sample-events.mjs 연습용 이벤트 데이터 (시드 고정)
  analytics/funnel.mjs        퍼널·세그먼트·공급·입금 대기·코호트·GMV 리포트
  skills/run-evals.mjs        스킬 형식 검사(verify에 추가) + 행동 평가
docs/
  ECC-ADOPTION.md             이 문서
  product/METRICS.md          지표 사전, 북극성 지표, 이벤트 형식
  ops/AUTOMATION-BACKLOG.md   자동화 후보 표 (연습 데이터 기준 첫 판)
THIRD_PARTY_NOTICES.md        ECC MIT 라이선스 고지
```

### 바로 해 보기
```bash
node scripts/analytics/funnel.mjs --sample     # 가짜 데이터로 퍼널 리포트
node scripts/check-i18n.mjs                    # 번역 짝 검사
node scripts/skills/run-evals.mjs              # 스킬 평가 계획
node scripts/skills/run-evals.mjs --run --k 3 cm-ops-automation   # 실제 평가 (본인 PC, 로그인 필요)
```
Claude Code에서는 "cm-funnel-analysis로 주간 리포트 써줘"처럼 스킬 이름을 부르거나, 그냥 "어디서 고객이 빠져?"라고 물으면 설명(description)을 보고 알아서 고른다.

연습 데이터 첫 리포트에서 보이는 것(가짜 데이터라 사실이 아니다. 분석이 심어 둔 패턴을 찾는지 확인용):
Parramatta·Lidcombe는 견적이 덜 붙어 완료율이 28~36%로 다른 지역(51~61%)보다 낮다 → 공급 문제. 선택 후 입금 확인 중앙값 16.7시간, 24시간 초과 24% → 입금 확인 자동화 근거.

## 세 가지 역량 연습 로드맵
각 단계는 "무엇을 직접 고치나"가 핵심이다. 고친 뒤 아래 수정 기록에 한 줄 남긴다.

### PM: 데이터로 고객 이해하기
1. `funnel.mjs --sample` 리포트를 읽고 `cm-funnel-analysis` 형식으로 "이번 주 할 일 3개"를 직접 써 본다. 그다음 Claude에게 같은 걸 시켜 비교한다.
2. `funnel.mjs`에 **가격대별 선택률** 섹션을 직접 추가한다 (견적이 최저가 대비 몇 %일 때 선택되나). METRICS.md에 지표 정의도 추가.
3. 견적 요청서(U-02)를 만들 때 `request_created` 이벤트를 실제로 기록하는 API를 붙이고, DB에서 CSV로 내보내 같은 스크립트로 분석한다. 가짜 → 진짜 전환.
4. 첫 실제 고객 10명 인터뷰 질문지를 `cm-product-brief` 질문표로 만든다.

### AX 엔지니어: 운영 자동화
1. `docs/ops/AUTOMATION-BACKLOG.md`의 점수를 실제 운영 감각으로 고쳐 본다(빈도·시간은 추정이라고 표시).
2. 1순위(입금 확인) 설계를 `cm-ops-automation` 형식으로 쓴다: 은행 내역 CSV 업로드 → 자동 대조 → 관리자 일괄 승인.
3. 구현: `api/`에 대조 Service + 흐름 테스트(`cm-springboot-tdd`). 불일치 사례 테스트를 먼저 쓴다.
4. 두 번째: 문의 분류(A-06)에 LLM을 붙인다. 규칙으로 안 되는 이유를 먼저 적고, 분류 정확도를 평가 세트로 잰다.
5. GitHub Actions 예약 실행으로 주간 퍼널 리포트를 자동 생성한다(실제 데이터가 생긴 뒤).

### AI 엔지니어: 오픈소스를 고쳐 쓰기
1. 본인 PC에서 `run-evals.mjs --run --k 3`으로 6개 스킬의 기준 점수를 잰다. (이 서버 환경은 Claude Code 로그인이 없어 실제 실행은 못 했다. 형식 검사와 계획 출력만 확인함)
2. 실패한 케이스를 하나 골라 원인(스킬에 없음 / 묻혀 있음 / 검사가 틀림)을 판단하고 고친 뒤 다시 잰다.
3. 스킬을 꺼 두고(폴더 이름 변경) 같은 평가를 돌려, 스킬이 실제로 점수를 올리는지 확인한다. 안 올리면 그 검사나 스킬은 가치가 없다.
4. `run-evals.mjs`에 **모델 채점기**(model-based grader)를 직접 추가한다. 예: 마케팅 문구가 "다른 업체 이름으로 바꿔도 통하는가"를 다른 모델 호출로 판정.
5. ECC에서 `seo`를 `cm-skill-eval` 절차대로 가져와 본다 (평가 먼저).
6. 잘 고친 스킬은 ECC에 기여(PR)할 수 있다. 예: `springboot-tdd`의 `@MockBean` → `@MockitoBean` 갱신. ECC `CONTRIBUTING.md`를 먼저 읽는다.

## 수정 기록
| 날짜 | 스킬/도구 | 무엇을 왜 | 평가 전 → 후 |
|---|---|---|---|
| 2026-12-21 | 6개 스킬 첫 판 | ECC 원본을 CleanMate 스택·시장·운영 방식에 맞게 고침 (각 스킬 `## 출처` 참고) | 기준 측정 전 |
| 2026-12-21 | run-evals.mjs | 로그인 안 된 환경에서 모든 케이스가 "스킬 실패"로 잘못 기록됨 → 실행 오류는 채점하지 않고 멈추게 고침 | - |
