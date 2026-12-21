# CleanMate DESIGN.md

AI 에이전트(Claude Code 등)와 사람이 함께 읽는 디자인 규칙서입니다.
화면을 만들거나 고칠 때는 이 문서를 먼저 읽고 그대로 따릅니다.
형식은 awesome-design-md(Google Stitch DESIGN.md 형식)의 9개 섹션을 따릅니다.

> 참고 서비스: 숨고(생활 서비스 견적 비교). 숨고의 **분위기와 화면 구성 방식**(밝은 바탕, 넉넉한 여백, 둥근 카드, 알약형 칩, 별점이 먼저 보이는 전문가 카드)만 참고했습니다.
> 숨고의 로고·보라색 브랜드 색·문구·이미지는 쓰지 않습니다. 색은 CleanMate의 코발트 블루를 씁니다.

---

## 1. Visual Theme & Atmosphere (분위기)

- **깔끔·청량·믿음직함.** 흰 바탕에 얇은 회색 테두리, 포인트는 코발트 블루 하나.
- **정보가 먼저, 장식은 나중.** 그라데이션·큰 그림자·일러스트 남발 금지. 사진(클리너 작업 사진)이 들어갈 자리만 시각적으로 풍부하게.
- **넉넉한 여백.** 한 화면에 정보를 꽉 채우지 않는다. 섹션 사이 32px 이상.
- **모바일 우선.** 최대 폭 448px(`max-w-md`) 화면을 먼저 완성하고 넓은 화면은 가운데 정렬.
- **이모지 사용 안 함.** 아이콘이 필요하면 `lucide-react` 선(line) 아이콘, 두께 기본값.
- **한국어 우선, 영어 병기.** 모든 문구는 `web/messages/ko.json`, `en.json`에 넣는다.

## 2. Color Palette & Roles (색과 역할)

토큰 이름으로만 쓴다. 코드에 `#1e5eff` 같은 값이나 `red-500` 같은 Tailwind 기본 색을 직접 쓰지 않는다.
정의 위치: `web/src/app/globals.css`

| 토큰 | 값 | 클래스 예 | 역할 |
|---|---|---|---|
| `cta` | `#1E5EFF` | `bg-cta`, `text-cta` | 주요 버튼, 링크, 강조 글자, 선택 상태 테두리 |
| `cta-pressed` | `#1A4FD6` | `active:bg-cta-pressed` | 주요 버튼을 누르고 있을 때 |
| `on-cta` | `#FFFFFF` | `text-on-cta` | cta 배경 위의 글자 |
| `accent-soft` | `#EEF3FF` | `bg-accent-soft` | 선택된 칩, 강조 태그 배경 |
| `background` | `#FFFFFF` | `bg-background` | 카드·입력칸·기본 화면 바탕 |
| `canvas` | `#F7F8FA` | `bg-canvas` | 섹션을 구분하는 옅은 회색 바탕, 목록 화면 바탕 |
| `surface-2` | `#F2F4F6` | `bg-surface-2` | 검색창 채움, 비활성 태그, 보조 버튼 |
| `foreground` | `#191F28` | `text-foreground` | 본문·제목 글자 |
| `muted` | `#6B7684` | `text-muted` | 보조 설명, 메타 정보(경력·지역) |
| `subtle` | `#AEB5BE` | `text-subtle` | 입력 힌트(placeholder), 비활성 글자, 구분점 |
| `line` | `#E5E8EB` | `border-line` | 카드·입력칸 테두리, 구분선 |
| `star` | `#FFB400` | `fill-star text-star` | 별점 아이콘만 |
| `danger` | `#E5484D` | `text-danger`, `border-danger` | 오류 문구, 오류 입력칸, 취소·분쟁 상태 |
| `success` | `#12A150` | `text-success` | 완료·입금 확인 상태 |

규칙
- 한 화면에서 코발트(cta)로 칠한 **채움 버튼은 하나**. 나머지는 테두리 버튼이나 글자 버튼.
- 가격 숫자는 `foreground` 굵게. 가격을 파랗게 칠하지 않는다(파랑은 "누를 수 있음" 신호).
- `star`는 별 아이콘 전용. 다른 곳에 노란색을 쓰지 않는다.

## 3. Typography Rules (글자)

- 글꼴: **IBM Plex Sans KR** (400/500/600/700), `next/font/google`로 불러옴. 대체: `system-ui`.
- 줄 간격: 본문 1.5, 제목 1.3(`leading-snug`).
- 숫자(가격·별점)는 굵게, 단위(원·$·건)는 같은 크기 보통 굵기.

| 역할 | 크기 / 굵기 | Tailwind | 쓰는 곳 |
|---|---|---|---|
| Display | 28px / 700 | `text-[28px] font-bold leading-snug` | 랜딩 첫 문장 |
| Title | 22px / 700 | `text-[22px] font-bold` | 화면 제목 |
| Section | 18px / 700 | `text-lg font-bold` | 섹션 제목("추천 클리너") |
| Subtitle | 16px / 600 | `font-semibold` | 카드 안 이름, 목록 제목 |
| Body | 16px / 400 | 기본 | 본문 |
| Small | 14px / 400~600 | `text-sm` | 보조 설명, 라벨 |
| Caption | 12px / 500 | `text-xs font-medium` | 배지, 사진 위 라벨, 메타 정보 |

## 4. Component Stylings (부품)

공용 부품은 `web/src/components/`(버튼·입력칸)와 `web/src/components/ui/`(칩·탭·검색창·상태 태그·별점·프로필·클리너 카드·견적 카드)에 있다. 새로 만들기 전에 먼저 있는 부품을 쓴다.
모든 부품을 한 화면에서 보려면 개발 서버를 켜고 `/preview`를 연다(가짜 데이터).

### 버튼 — `Button.tsx`
| 종류 | 모양 | 상태 |
|---|---|---|
| `primary` | `bg-cta text-on-cta`, 높이 52px, `rounded-card`, 600 굵기, 가로 꽉 | 누름 `bg-cta-pressed`, 비활성 `opacity-50` |
| `secondary` | `bg-background border border-line text-foreground` | 누름 `bg-surface-2` |
| `ghost` | 배경 없음, `text-cta` 600 | 누름 시 밑줄 |

### 입력칸 — `Field.tsx`
- 라벨(14px 600) 위, 입력칸 아래 오류 문구(14px `text-danger`).
- 입력칸: 높이 52px, `rounded-card`, `border-line`, 힌트 `placeholder:text-subtle`.
- 포커스: `border-cta` + 바깥 링 없음. 오류: `border-danger`.

### 검색창
- 알약 모양(`rounded-pill`), `bg-surface-2`, 테두리 없음, 왼쪽에 `Search` 아이콘(`text-subtle`), 높이 48px.

### 칩(필터·선택) — `rounded-pill`
- 기본: `border border-line bg-background text-foreground`, 14px 500, 좌우 14px 여백.
- 선택: `border-cta bg-accent-soft text-cta` 600.

### 상태 태그(작은 배지) — `rounded-tag`
- 12~14px 600, 좌우 8px.
- 진행 중/대기: `bg-accent-soft text-cta` · 마감/비활성: `bg-surface-2 text-muted` · 완료: `text-success bg-surface-2` · 문제: `text-danger bg-surface-2`.

### 탭
- 글자 16px 600, 선택된 탭만 `text-foreground` + 아래 2px `foreground` 밑줄, 나머지 `text-subtle`.

### 클리너 카드 (추천·찾기 목록)
위에서 아래 순서:
1. 서비스 분류 — `text-xs text-muted` (예: "입주 청소 · 이사 청소")
2. 이름 — 16px 700
3. 평점 줄 — `Star`(채움, `text-star fill-star`, 14px) + 평점 `font-semibold` + `(후기 수)` `text-muted` + ` · 경력 N년` `text-muted`
4. 작업 사진 3칸 가로 줄, `rounded-tag`. 첫 사진 왼쪽 위에 `Caption` 배지(`bg-background`, 검은 반투명 배경은 쓰지 않음). 사진이 없으면 `bg-surface-2` 빈 칸.
- 카드: `rounded-card border border-line bg-background p-4`. 그림자 없음.

### 견적 카드 (고객 견적 비교)
1. 윗줄: 원형 프로필 사진 40px + 이름(600) + 평점 줄(위와 같은 형식)
2. 금액: `text-xs text-muted` "총 견적" 아래 20px 700 금액
3. 포함 항목 칩 몇 개(상태 태그 스타일)
4. 아래: 높이 44px 테두리 버튼 "프로필 보기" (카드 안에는 파란 채움 버튼을 두지 않는다)
- 카드를 눌러 고르고, 선택된 카드는 테두리 `border-cta` 2px + 오른쪽 위 "선택됨" 태그.
- 예약은 화면 아래 고정 바(`shadow-float`)의 `primary` 버튼 하나로 한다.
- 금액은 호주 달러, `$420`처럼 표시(`currencyDisplay: "narrowSymbol"`).

### 상단 바
- 높이 56px, 왼쪽 워드마크 "CleanMate"(`text-cta` 20px 700), 오른쪽 메뉴·언어 전환. 바탕 `bg-background`, 스크롤 시 아래 `border-line`.

## 5. Layout Principles (배치·간격)

- 4px 단위 간격. 자주 쓰는 값: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40.
- 화면 좌우 여백 20px(`px-5`). 카드 안 여백 16px(`p-4`).
- 카드 사이 12px(`gap-3`), 섹션 사이 32~40px(`mt-8`~`mt-10`), 섹션 제목과 내용 사이 12px.
- 홈 구성 순서: 상단 바 → 검색창 → 카테고리 아이콘 그리드(4열) → 섹션 "추천 클리너"(가로 스크롤 카드) → 이용 안내.
- 가로로 넘기는 목록은 마지막 카드가 반쯤 보이도록 둬서 "더 있음"을 알린다.

## 6. Depth & Elevation (깊이)

- 기본은 **그림자 없이 테두리(`border-line`)로 구분**한다.
- 떠 있는 요소(하단 고정 버튼 바, 바텀시트, 토스트)만 `shadow-float` 사용.
- 층 순서: `canvas`(가장 아래) → `background` 카드 → `shadow-float` 떠 있는 요소.
- 바텀시트 윗모서리만 둥글게(`rounded-t-sheet`, 20px).

## 7. Do's and Don'ts

Do
- 토큰 클래스(`bg-cta`, `text-muted`, `rounded-card`, `rounded-pill`)만 쓴다.
- 별점·후기 수·경력처럼 신뢰를 주는 숫자를 카드 윗부분에 둔다.
- 버튼 문구는 "동사로 끝나는 짧은 말"(견적 요청하기, 이 견적 선택).
- 수정 후 `node scripts/verify.mjs --web`(lint, 타입체크, 디자인 검사)가 통과하는지 확인한다.

Don't
- 색 값(`#...`, `rgb(...)`)이나 Tailwind 기본 색(`red-500`, `gray-100`, `bg-white`)을 직접 쓰지 않는다.
- `rounded-lg`, `rounded-xl` 같은 기본 모서리를 쓰지 않는다(토큰만).
- 이모지, 보라색, 그라데이션 배경을 쓰지 않는다.
- 숨고의 로고·문구·사진을 가져오지 않는다.
- 한 화면에 채움 파란 버튼을 두 개 이상 두지 않는다.

## 8. Responsive Behavior (화면 크기)

- 기준 폭 375px. 콘텐츠 최대 폭 448px(`max-w-md mx-auto`).
- 768px 이상(태블릿·PC)에서도 처음엔 같은 1단 배치를 가운데 정렬로 쓴다(관리자 화면만 예외로 넓게).
- 누를 수 있는 것은 최소 44×44px.
- 하단 고정 버튼 바는 아이폰 아래 여백(`pb-[env(safe-area-inset-bottom)]`)을 둔다.

## 9. Agent Prompt Guide (에이전트용 요약)

빠른 색 참조: 포인트 `cta #1E5EFF` · 글자 `foreground #191F28` · 보조 `muted #6B7684` · 테두리 `line #E5E8EB` · 옅은 바탕 `canvas #F7F8FA` · 별 `star #FFB400`

화면을 만들 때 쓸 프롬프트 예
- "DESIGN.md를 따라 U-04 견적 비교 화면을 만들어. 견적 카드 형식(4장)을 쓰고, 바탕은 canvas, 카드는 background. 문구는 messages에 넣어."
- "DESIGN.md의 클리너 카드 형식으로 추천 클리너 가로 목록을 만들어. 사진이 없으면 surface-2 빈 칸."

확인 명령
```
cd web
npm run check:design   # scripts/check-design-tokens.mjs: 토큰 밖 색·모서리, 이모지, tsx 안 한글 문구 검사
npm run lint
npm run build
```

참고 시안(이전 버전): 디자인 시안 보드 https://claude.ai/artifact/Mi8VkFqn3rv7zcASJMEnJd , 클릭 프로토타입 https://claude.ai/artifact/BwCfWrRufK39vJvMsf6Cba
