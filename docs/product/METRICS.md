# 지표 사전 (Metrics)

PM이 "잘 되고 있나?"에 숫자로 답하기 위한 약속. 지표 이름은 여기 있는 것만 쓴다.
같은 단어를 사람마다 다르게 세면 회의가 숫자 싸움이 된다. 그래서 **정의를 먼저 고정**한다.

## 북극성 지표
**주간 완료 예약 수** (`weekly_completed_jobs`): 한 주 동안 `job_completed`가 찍힌 요청 수.
고객은 청소가 끝나야 가치를 얻고, 클리너는 일을 끝내야 돈을 받는다. 양쪽 가치가 동시에 생기는 유일한 순간이라 이걸 고른다.
(가입자 수, 요청 수는 한쪽만 보는 숫자라 보조 지표로만 쓴다.)

## 이벤트 형식
분석 스크립트(`scripts/analytics/funnel.mjs`)가 읽는 CSV. 나중에 API에서 이벤트를 기록할 때도 이 이름·열을 그대로 쓴다.

| 열 | 뜻 |
|---|---|
| ts | ISO 시각 (UTC) |
| event | 아래 이벤트 이름 |
| customer_id, partner_id, request_id | 누가, 어느 요청 |
| service_type | end_of_lease / regular / deep / carpet / move_in |
| suburb | 지역 (예: Strathfield) |
| channel | 고객 최초 유입 채널 (UTM `utm_source` 값) |
| amount | 견적·결제 금액(A$), 후기에서는 별점 |

| 이벤트 | 언제 찍나 | 화면 |
|---|---|---|
| request_created | 고객이 견적 요청서 제출 | U-02 |
| quote_submitted | 클리너가 견적 제출 | P-05 |
| quote_selected | 고객이 견적 선택 | U-04 |
| payment_confirmed | 관리자가 입금 확인 | A-07 |
| job_completed | 완료 확인 | U-06 / A-05 |
| review_written | 후기 작성 | U-09 |

## 퍼널 지표
| 이름 | 정의 | 왜 보나 |
|---|---|---|
| quote_coverage | 견적 1개 이상 받은 요청 / 전체 요청 | 0개면 고객은 아무것도 못 받고 떠난다. 공급 부족 신호 |
| comparison_rate | 견적 3개 이상 받은 요청 / 전체 요청 | "비교"가 우리 핵심 가치. 1~2개면 비교가 안 된다 |
| time_to_first_quote | 요청 → 첫 견적 시간의 중앙값 | 이사 청소는 급하다. 길면 다른 데 맡긴다 |
| selection_rate | 선택 / 요청 | 견적 가격·신뢰가 맞는지 |
| payment_wait | 선택 → 입금 확인 시간 중앙값, 24시간 초과 비율 | 수동 운영 병목. 자동화 우선순위 근거 |
| completion_rate | 완료 / 요청 | 최종 전환 |
| review_rate | 후기 / 완료 | 다음 고객의 신뢰 재료 |
| repeat_90d | 첫 완료 후 90일 안에 다시 요청한 고객 비율 (첫 완료 월 코호트) | 재이용 = 입소문의 바탕 |
| partner_win_rate | 클리너별 선택된 견적 / 낸 견적 | 낮은 클리너는 이탈 위험. 공급 유지 |
| gmv | 완료 금액 합 (A$) | 수수료 모델의 기반 |

## 세그먼트
channel(유입), service_type(서비스), suburb(지역)는 항상 같이 본다. 평균은 문제를 숨긴다:
전체 견적 수가 괜찮아도 특정 지역에서는 0개일 수 있다.

## 해석 규칙
- 표본이 30건 미만인 세그먼트는 "참고"로만 말한다.
- 코호트의 최근 월은 관측 기간이 부족하니 비교에서 뺀다.
- 두 리포트 숫자가 다르면 행동하기 전에 정의(기간, 시간대, 중복 제거)부터 맞춘다.
