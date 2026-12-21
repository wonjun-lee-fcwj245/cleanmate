# 디자인 규칙 (숨고풍, 확정)

- 느낌: 깔끔·청량. 흰 배경, 얇은 테두리, 코발트 포인트. 이모지 사용 안 함.
- 글꼴: IBM Plex Sans KR (400/500/600/700)

## 색 (globals.css 토큰)
| 토큰 | 값 | 용도 |
|---|---|---|
| cta | #1E5EFF | 주요 버튼·강조 글자·링크 |
| accent-soft | #EEF3FF | 선택된 칩·강조 태그 배경 |
| background | #FFFFFF | 배경 |
| surface-2 | #F2F4F6 | 보조 면·비활성 태그 |
| foreground | #191F28 | 본문 글자 |
| muted | #6B7684 | 보조 글자 |
| line | #E5E8EB | 테두리 |
| on-cta | #FFFFFF | cta 배경 위 글자 |
| danger | #DC2626 | 오류 문구·오류 테두리 |

## 자동 검사
`scripts/check-design-tokens.mjs`가 이 규칙을 검사합니다(`npm run check:design`). 토큰에 없는 색이 필요하면 globals.css와 이 표에 먼저 토큰을 추가하세요.

## 모양
- 카드·버튼·칩 모서리 8px (rounded-card), 작은 태그 6px (rounded-tag)
- 큰 버튼 높이 약 50px, 글자 굵게(600)
- 작은 태그: 글자 굵게(600), 이모지 없음. 강조는 accent-soft 배경 + cta 글자, 비활성은 surface-2 + muted
- 홈: 상단 검색, 카테고리 아이콘 그리드, 추천 클리너 카드
- 모바일 우선 (최대 폭 약 448px 기준으로 먼저 설계)

참고: 디자인 시안 보드 https://claude.ai/artifact/Mi8VkFqn3rv7zcASJMEnJd , 클릭 프로토타입 https://claude.ai/artifact/BwCfWrRufK39vJvMsf6Cba
