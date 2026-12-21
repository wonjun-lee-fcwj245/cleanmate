# CleanMate DESIGN.md

AI 에이전트(Claude Code 등)와 사람이 함께 읽는 디자인 규칙서입니다.
화면을 만들거나 고칠 때는 이 문서를 먼저 읽고 그대로 따릅니다.
형식은 awesome-design-md(Google Stitch DESIGN.md 형식)의 9개 섹션을 따릅니다.

> **기준 시안: CleanMate 웹·앱 프로토타입** (https://claude.ai/artifact/TbPJRPLXvFA1RuaMLsrbHf , 원본 `prototype/Main.dc.html`, `Web.dc.html`)
> 이 문서와 프로토타입이 다르면 프로토타입이 맞습니다. 프로토타입을 바꾸면 이 문서도 함께 고칩니다.
> 분위기는 숨고(생활 서비스 견적 비교)를 참고했지만, 숨고의 로고·보라색·문구·이미지는 쓰지 않습니다.

---

## 1. Visual Theme & Atmosphere (분위기)

- **깔끔·청량·믿음직함.** 흰 바탕에 얇은 회색 테두리, 포인트는 코발트 블루 하나.
- **정보가 먼저, 장식은 나중.** 그라데이션·큰 그림자·일러스트를 쓰지 않는다.
- **넉넉한 여백.** 섹션 사이 32px 이상.
- **모바일(앱) 우선, 웹도 함께.** 앱 화면(390px)을 먼저 완성하고, 웹(1280px)은 같은 부품으로 넓게 배치한다.
- **이모지 사용 안 함.** 아이콘은 `lucide-react` 선(line) 아이콘. 서비스 아이콘은 `text-cta`, 두께 1.8.
- **한국어 우선, 영어 병기.** 모든 문구는 `web/messages/ko.json`, `en.json`에 넣는다.

## 2. Color Palette & Roles (색과 역할)

토큰 이름으로만 쓴다. 코드에 `#1e5eff` 같은 값이나 `red-500` 같은 Tailwind 기본 색을 직접 쓰지 않는다.
정의 위치: `web/src/app/globals.css`

| 토큰 | 값 | 클래스 예 | 역할 |
|---|---|---|---|
| `cta` | `#1E5EFF` | `bg-cta`, `text-cta` | 주요 버튼, 링크, 강조 글자, 선택 상태 테두리 |
| `cta-pressed` | `#1A4FD6` | `active:bg-cta-pressed` | 주요 버튼을 누르고 있을 때, 링크 hover |
| `on-cta` | `#FFFFFF` | `text-on-cta` | cta 배경 위의 글자 |
| `accent-soft` | `#EEF3FF` | `bg-accent-soft` | 선택된 칩, 강조 태그, 안내 상자, 진행 중 배너 |
| `background` | `#FFFFFF` | `bg-background` | 카드·입력칸·기본 화면 바탕 |
| `canvas` | `#F7F8FA` | `bg-canvas` | 목록·비교 화면 바탕(흰 카드를 올려 구분) |
| `surface-2` | `#F2F4F6` | `bg-surface-2` | 검색창, 서비스 아이콘 칸, 프로필 동그라미, 포함 항목 태그, 사진 빈 칸 |
| `foreground` | `#191F28` | `text-foreground` | 본문·제목 글자 |
| `muted` | `#6B7684` | `text-muted` | 보조 설명, 메타 정보, 비선택 탭 |
| `subtle` | `#AEB5BE` | `text-subtle` | 입력 힌트(placeholder), 검색 아이콘 |
| `line` | `#E5E8EB` | `border-line` | 카드·입력칸 테두리, 구분선 |
| `star` | `#FFB400` | `fill-star text-star` | 별점 아이콘만 |
| `danger` | `#E5484D` | `text-danger`, `border-danger` | 오류 문구, 오류 입력칸, 취소·분쟁 상태 |
| `success` | `#12A150` | `text-success` | 완료·입금 확인 상태 |

규칙
- 한 화면에서 코발트(cta)로 칠한 **채움 버튼은 하나**. 나머지는 테두리 버튼이나 글자 버튼.
- 가격 숫자는 `foreground` 굵게. 가격을 파랗게 칠하지 않는다(파랑은 "누를 수 있음" 신호).
- `star`는 별 아이콘 전용.

## 3. Typography Rules (글자)

- 글꼴: **IBM Plex Sans KR** (400/500/600/700). 줄 간격 1.5, 제목 1.3. 한국어 줄바꿈은 낱말 단위(`word-break: keep-all`).

| 역할 | 크기 / 굵기 | 쓰는 곳 |
|---|---|---|
| Display | 28px / 700 | 랜딩 첫 문장, 웹 화면 제목 |
| Title | 22px / 700 | 로그인·회원가입 제목 |
| Header | 20px / 700 | 상단 바 워드마크, 탭 화면 제목(마이페이지) |
| Section | 18px / 700 | 섹션 제목("추천 클리너"), 고정 바 금액 |
| Price | 20px / 700 | 견적 카드 금액 |
| Body | 16px / 400~600 | 본문, 카드 안 이름(600), 메뉴 줄 |
| Button-2 | 15px / 600 | 보조 버튼, 역할 선택 버튼, 검색창 글자 |
| Small | 14px / 400~600 | 보조 설명, 라벨(600), 글자 버튼 |
| Icon label | 13px / 400 | 서비스 아이콘 이름, 하단 탭 이름 |
| Caption | 12px / 600 | 태그, 메타 정보 |

## 4. Component Stylings (부품)

공용 부품: `web/src/components/`(버튼·입력칸·언어 전환·하단 탭)와 `web/src/components/ui/`(칩·검색창·상태 태그·별점·프로필·클리너 카드·견적 카드). 새로 만들기 전에 먼저 있는 부품을 쓴다. 부품 모음은 개발 서버에서 `/preview`.

### 버튼 — `Button.tsx`
| 종류 | 모양 |
|---|---|
| `primary` | 높이 52px, `rounded-card`, `bg-cta text-on-cta`, 16px 600, 누름 `bg-cta-pressed` |
| `secondary` | 높이 48px, `rounded-card`, `border-line bg-background`, 15px 600 |
| `ghost` | 배경 없음, `text-cta` 14px 600, 최소 높이 44px. 로그아웃처럼 약한 행동은 `text-muted` |

### 입력칸 — `Field.tsx`
- 라벨 14px 600, 라벨과 칸 사이 6px. 칸 높이 52px, `rounded-card`, 좌우 14px, 글자 16px.
- 힌트 `placeholder:text-subtle`, 포커스 `border-cta`, 오류 `border-danger` + 아래 14px `text-danger`.

### 역할 선택(고객/클리너)
- 두 칸 반반, 높이 48px, `rounded-card`. 선택: `border-cta bg-accent-soft text-cta` 600, 비선택: `border-line text-muted`.
- 클리너를 고르면 아래에 안내 상자(`bg-accent-soft rounded-card px-3.5 py-3` 14px).

### 검색창
- 높이 48px, `rounded-pill`, `bg-surface-2`, 테두리 없음, 왼쪽 18px 검색 아이콘(`text-subtle`), 글자 15px `text-muted`.

### 칩 — `rounded-pill`
- 기본: `border-line bg-background`, 14px 500. 선택: `border-cta bg-accent-soft text-cta` 600.

### 태그 — `rounded-tag`
- 12px 600, 좌우 8px, 위아래 2px.
- 강조(진행·선택됨·역할·언어): `bg-accent-soft text-cta` · 포함 항목: `bg-surface-2 text-foreground` · 마감: `bg-surface-2 text-muted` · 완료: `text-success` · 문제: `text-danger`.

### 프로필 동그라미 — `Avatar.tsx`
- `rounded-full bg-surface-2 text-muted` 600, 이름 첫 글자. 카드 안 40px, 마이페이지 48px.

### 상단 바
- 높이 56px, 좌우 20px. 왼쪽 워드마크 "CleanMate"(`text-cta` 20px 700).
- 랜딩(로그인 전): 오른쪽 글자 버튼 "로그인"(`text-foreground`) · "회원가입"(`text-cta`), 아래 `border-line`.
- 로그인 후 홈: 오른쪽 언어 전환 "KO · EN"(14px, 현재 언어만 `text-foreground` 600).
- 하위 화면: 왼쪽 44px 뒤로 버튼 + 제목 16px 600.

### 하단 탭 (앱, 로그인 후) — `BottomTabs.tsx`
- 높이 64px, 위 `border-line`, 4칸: 홈 · 요청 · 예약 · 마이. 아이콘 위 + 13px 이름 아래.
- 현재 탭 `text-cta` 700, 나머지 `text-muted` 500. 아직 화면이 없는 탭은 반투명으로 두고 누를 수 없게 한다. 웹(768px 이상)에서는 숨기고 상단 바 메뉴로 대신한다.

### 서비스 아이콘 그리드 (홈)
- 4열, 세로 간격 16px · 가로 8px. 52px 정사각형 `rounded-card bg-surface-2` 안에 24px `text-cta` 아이콘, 아래 13px 이름.

### 진행 중 요청 배너 (홈)
- `border-cta bg-accent-soft rounded-card p-4`. 위 12px `text-cta` 600 "진행 중인 요청", 아래 16px 600 내용, 오른쪽 14px 600 `text-cta` 행동.

### 클리너 카드
1. 서비스 분류 `text-xs text-muted` → 2. 이름 16px 700 → 3. 평점 줄 → 4. 작업 사진 3칸(`rounded-tag bg-surface-2`, 간격 4px, 위 여백 10px)
- `rounded-card border-line p-4`, 그림자 없음. 앱은 폭 250px 가로 스크롤, 웹은 그리드(최소 240px).

### 평점 줄 — `Rating.tsx`
- 14px 별(`fill-star`) + 평점 700 + `(후기 수) · 경력 N년` `text-muted`, 14px.

### 후기 카드 (홈)
- `rounded-card border-line p-4`. 평점 줄(별 + 평점 + `· 서비스 · 지역`), 본문 14px, 아래 12px `text-muted` 작성자.

### 견적 카드 (고객 견적 비교)
- 카드 전체가 고르기 버튼이다. 카드 안에 따로 버튼을 두지 않는다.
- 1) 40px 프로필 + 이름 600 + 평점 줄 → 2) 12px `text-muted` "총 견적 (GST 포함)" → 3) 20px 700 금액 → 4) 포함 항목 태그 + 언어 태그(강조) → 5) 14px `text-muted` 한 줄 메모
- 선택: 테두리 2px `border-cta` + 오른쪽 위 "선택됨" 태그. 비선택: 1px `border-line`.
- 비교 화면 바탕은 `canvas`. 아래 고정 바: 왼쪽에 고른 클리너 이름(12px `text-muted`)과 금액(18px 700), 오른쪽에 `primary` "이 견적으로 예약".
- 금액은 호주 달러 `$420`(`currencyDisplay: "narrowSymbol"`).

### 마이페이지 메뉴
- 프로필 줄: `rounded-card border-line p-4`, 48px 프로필 + 이름 600 옆 역할 태그 + 아래 14px 이메일.
- 메뉴 줄: 높이 52px, 아래 `border-line`, 16px. 언어 줄은 오른쪽에 "KO · EN" 전환.
- 로그아웃은 맨 아래 `ghost` + `text-muted`.

## 5. Layout Principles (배치·간격)

- 4px 단위. 자주 쓰는 값: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40.
- 화면 좌우 여백 20px(`px-5`). 카드 안 여백 16px(`p-4`). 카드 사이 12px. 섹션 사이 32~40px.
- 랜딩 순서: 상단 바 → 소개 태그 → 첫 문장 → 버튼 두 개(견적 요청하기 / 클리너로 시작하기) → "이렇게 진행돼요" 3단계(번호 원 28px).
- 홈 순서: 상단 바 → 검색창 → 진행 중 요청 배너(있을 때) → 서비스 아이콘 8개 → 추천 클리너 → 최근 후기 → 하단 탭.

## 6. Depth & Elevation (깊이)

- 기본은 **그림자 없이 테두리(`border-line`)**로 구분한다.
- 떠 있는 요소(하단 고정 바, 바텀시트)만 `shadow-float`(위쪽 16px 흐림, 8% 진하기).
- 층 순서: `canvas` → `background` 카드 → `shadow-float`.

## 7. Do's and Don'ts

Do
- 토큰 클래스(`bg-cta`, `text-muted`, `rounded-card`, `rounded-pill`)만 쓴다.
- 별점·후기 수·경력처럼 신뢰를 주는 숫자를 카드 윗부분에 둔다.
- 버튼 문구는 짧은 동사(견적 요청하기, 이 견적으로 예약).
- 수정 후 `node scripts/verify.mjs --web`이 통과하는지 확인한다.

Don't
- 색 값이나 Tailwind 기본 색(`red-500`, `bg-white`)을 직접 쓰지 않는다.
- `rounded-lg` 같은 기본 모서리를 쓰지 않는다.
- 이모지, 보라색, 그라데이션을 쓰지 않는다.
- 한 화면에 채움 파란 버튼을 두 개 이상 두지 않는다.
- 아직 없는 화면으로 가는 링크를 만들지 않는다(눌러도 아무 일 없는 자리로 둔다).

## 8. Responsive Behavior (화면 크기)

- 앱 기준 폭 390px, 콘텐츠 최대 448px(`max-w-md`).
- 웹(768px 이상): 전체 최대 폭 1120px. 로그인·회원가입 같은 입력 화면은 420~480px 가운데. 카드 목록은 그리드(`minmax(240~320px, 1fr)` 자동 채움). 하단 탭 대신 상단 바 메뉴.
- 누를 수 있는 것은 최소 44×44px. 하단 고정 바는 아이폰 아래 여백(`env(safe-area-inset-bottom)`)을 둔다.

## 9. Agent Prompt Guide (에이전트용 요약)

빠른 참조: 포인트 `cta #1E5EFF` · 글자 `#191F28` · 보조 `#6B7684` · 테두리 `#E5E8EB` · 회색 칸 `surface-2 #F2F4F6` · 목록 바탕 `canvas #F7F8FA` · 별 `#FFB400` · 모서리 8px · 버튼 52px(보조 48px)

프롬프트 예
- "docs/DESIGN.md와 프로토타입의 견적 비교 화면대로 U-04를 만들어. 견적 카드 부품을 쓰고 문구는 messages에 넣어."

확인 명령
```
node scripts/verify.mjs --web   # lint, 타입체크, 디자인 검사
cd web && npm run check:design   # 디자인 검사만 (scripts/check-design-tokens.mjs)
```
