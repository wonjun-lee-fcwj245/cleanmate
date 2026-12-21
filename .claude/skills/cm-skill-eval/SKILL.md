---
name: cm-skill-eval
description: .claude/skills의 스킬을 새로 만들거나 고칠 때, 또는 ECC 같은 오픈소스 스킬을 가져와 CleanMate용으로 바꿀 때 사용. 평가 케이스(evals.json)를 먼저 쓰고, 스킬을 고친 뒤 scripts/skills/run-evals.mjs로 pass@k·pass^k를 비교하는 순서를 안내한다.
---

# 스킬 만들기·고치기·평가하기 (AI 엔지니어 연습)

스킬은 프롬프트로 된 코드다. 코드처럼 **기대 동작을 먼저 적고(평가), 바꾸고, 측정한다.**
"더 좋아진 것 같다"는 근거가 아니다. 같은 평가를 전후로 돌린 숫자가 근거다.

## 1. 오픈소스 스킬을 가져올 때
1. 원본을 통째로 복사하지 않는다. 먼저 읽고 표로 정리한다: 유지 / 바꿈 / 뺌 / 추가.
2. 우리 사실과 안 맞는 가정을 찾는다. 예: 원본이 Maven·Testcontainers를 가정하는데 우리는 Gradle·H2. 원본이 X/LinkedIn 채널인데 우리는 한인 커뮤니티.
3. 낡은 내용을 확인한다(예: `@MockBean` 지원 중단). 버전에 따라 바뀌는 건 공식 문서로 확인한다.
4. 스킬 끝에 `## 출처` 섹션: 원본 경로, 라이선스, 표로 정리한 변경 내역. MIT 라이선스 전문은 `THIRD_PARTY_NOTICES.md`.

## 2. 평가를 먼저 쓴다 (`evals.json`)
스킬이 반드시 해야 할 행동과 절대 하면 안 되는 행동을 2~4개 케이스로 쓴다.
```json
[{ "id": "짧은-이름",
   "prompt": "실제 사용자가 할 법한 요청. 평가 중 파일을 바꾸지 않게 '파일은 쓰지 마'를 붙인다",
   "checks": [
     { "type": "includes", "value": ["반드시 나올 말"], "why": "왜 중요한지" },
     { "type": "excludes", "value": ["나오면 안 되는 말"], "why": "" },
     { "type": "includesAny", "value": ["표현1", "표현2"], "why": "같은 뜻 여러 표현 허용" },
     { "type": "regex", "value": "결론[:：]", "why": "" }
   ] }]
```
좋은 검사는 **스킬이 없으면 실패할 것**을 본다. 스킬 없이도 통과하는 검사는 스킬의 가치를 재지 못한다.
(연습: 스킬 폴더 이름을 잠깐 바꿔 끄고 돌려 보면, 어떤 검사가 실제로 스킬 덕분인지 보인다.)

## 3. 돌리고 비교한다
```bash
node scripts/skills/run-evals.mjs --lint               # 형식 검사 (verify에 포함)
node scripts/skills/run-evals.mjs                      # 계획만: 몇 번 호출할지
node scripts/skills/run-evals.mjs --run --k 3 cm-ops-automation   # 실제 실행 (토큰 사용)
```
- pass@k: k번 중 한 번이라도 통과 → 할 수는 있나
- pass^k: k번 모두 통과 → 믿고 맡길 수 있나. **운영에 쓰는 스킬은 pass^3을 목표로.**
- 결과 원문은 `.claude/eval-results/`(git 제외)에 남는다. 스킬 수정 전후 파일을 비교한다.

## 4. 고치는 요령
- 실패 원문을 먼저 읽는다. 모델이 규칙을 몰랐나(스킬에 없음), 알았는데 어겼나(규칙이 묻혀 있음), 검사가 틀렸나(표현만 다름).
- 규칙이 묻혀 있으면 위로 올리고 짧게. 긴 스킬은 컨텍스트를 먹고 규칙이 흐려진다(400줄 제한).
- 계산·검사처럼 결정적인 일은 스킬 문장이 아니라 스크립트로 옮긴다(예: `check-i18n.mjs`, `funnel.mjs`). 스크립트는 매번 같은 답을 낸다.
- 한 번에 하나만 바꾸고 다시 잰다.

## 5. 학습 기록
바꿀 때마다 `docs/ECC-ADOPTION.md`의 "수정 기록" 표에 한 줄: 날짜, 스킬, 무엇을 왜 바꿨나, 평가 전→후.
이 표가 AI 엔지니어 포트폴리오 근거가 된다.

## 출처
ECC `skills/eval-harness`, `skills/skill-comply` (MIT, affaan-m/everything-claude-code)의 개념을 가져와 직접 구현.
- 가져온 것: capability/regression 평가 구분, code-based grader, pass@k·pass^k
- 바꾼 것: ECC는 평가를 마크다운 체크리스트로 사람이 기록 → 우리는 **`evals.json` + 실행·채점 스크립트**로 자동화
- 추가: 스킬 형식 검사(lint)를 verify에 연결, 출처 섹션 필수, 오픈소스 가져오기 절차
- 뺀 것: model-based grader, 여러 모델 비교 (다음 단계 연습 과제로 남김)
