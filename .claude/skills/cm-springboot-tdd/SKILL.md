---
name: cm-springboot-tdd
description: CleanMate 백엔드(api/, Spring Boot 3.5, Gradle, H2 테스트 DB)에 새 API나 기능을 테스트 먼저 방식으로 만들 때 사용. HTTP 흐름 테스트(AuthFlowTest 방식), 구조 규칙(ArchitectureTest), OpenAPI 계약 갱신까지 한 번에 지키게 한다. 엔드포인트 추가, 버그 수정, 서비스 로직 변경에 쓴다.
---

# CleanMate Spring Boot TDD

테스트를 먼저 쓰는 이유: 에이전트가 코드를 쓰면 "돌아가는 것처럼 보이는" 코드가 나오기 쉽다.
실패하는 테스트를 먼저 두면 **"완료"의 기준이 코드보다 먼저 정해진다.** 하네스(verify)가 그 기준을 기계로 확인한다.

## 순서
1. **스펙 확인**: 어느 화면(MVP.md ID)을 위한 API인가, 누가(CUSTOMER/PARTNER/ADMIN) 부르나, 실패하면 어떤 오류 코드인가.
2. **흐름 테스트 먼저** (`api/src/test/java/com/cleanmate/api/<기능>/<기능>FlowTest.java`) → `cd api && ./gradlew test` 로 **실패하는 것을 확인**한다. 실패를 안 보고 넘어가면 테스트가 진짜 검사하는지 모른다.
3. **최소 구현**: Controller → Service → Repository. DTO는 record, 응답 이름은 `...Response`.
4. **초록 확인** 후 리팩터링.
5. **마무리**: `node scripts/verify.mjs` — 계약(`contracts/openapi.json`)과 프론트 타입(`web/src/api/schema.d.ts`)이 다시 생성된다. 둘 다 커밋한다.

## 흐름 테스트 (우리 표준: 실제 HTTP처럼)
기존 `AuthFlowTest`를 본뜬다. 단위 테스트보다 이걸 먼저 쓴다. 고객 입장에서 "되는가"를 확인하기 때문이다.

```java
@SpringBootTest
@AutoConfigureMockMvc
class QuoteRequestFlowTest {
    @Autowired MockMvc mvc;
    @Autowired ObjectMapper json;

    // 테스트끼리 데이터가 섞이지 않게 이메일을 매번 다르게 만든다
    private String tokenFor(String role) throws Exception {
        String email = role.toLowerCase() + System.nanoTime() + "@test.com";
        String res = mvc.perform(post("/api/auth/signup").contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"email":"%s","password":"password123","name":"테스트","role":"%s"}
                    """.formatted(email, role)))
            .andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        return json.readTree(res).get("token").asText();
    }

    @Test
    void 고객은_견적요청을_만들고_내목록에서_볼수있다() throws Exception {
        String token = tokenFor("CUSTOMER");
        mvc.perform(post("/api/requests").header("Authorization", "Bearer " + token)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"serviceType":"END_OF_LEASE","suburb":"Strathfield","date":"2027-01-15"}
                    """))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("WAITING_QUOTES"));
        mvc.perform(get("/api/requests/mine").header("Authorization", "Bearer " + token))
            .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    void 클리너는_견적요청을_만들수없다() throws Exception {
        mvc.perform(post("/api/requests").header("Authorization", "Bearer " + tokenFor("PARTNER"))
                .contentType(MediaType.APPLICATION_JSON).content("{}"))
            .andExpect(status().isForbidden());
    }
}
```

각 기능마다 최소한 다음을 테스트한다:
- 정상 흐름 1개 (화면에서 사용자가 하는 순서 그대로)
- **권한**: 다른 역할, 토큰 없음, **남의 데이터**(다른 고객의 요청 id로 조회 → 403/404). 마켓플레이스에서 가장 흔한 사고다.
- **입력 검증**: 필수값 누락 → 400 + 오류 코드
- **상태 전이**: 이미 선택된 요청에 또 견적 제출 → 409 같은 규칙

## 단위 테스트 (계산·규칙이 복잡할 때만)
가격 계산, 상태 전이 규칙처럼 경우의 수가 많은 Service 로직은 Mockito로 따로 테스트한다.
```java
@ExtendWith(MockitoExtension.class)
class QuoteServiceTest {
    @Mock QuoteRepository quotes;
    @InjectMocks QuoteService service;

    @ParameterizedTest
    @EnumSource(value = RequestStatus.class, names = {"BOOKED", "CANCELLED"})
    void 마감된_요청에는_견적을_낼수없다(RequestStatus status) { /* ... ApiException 409 기대 */ }
}
```
웹 계층만 따로 테스트할 때는 `@WebMvcTest` + **`@MockitoBean`** 을 쓴다. (`@MockBean`은 Spring Boot 3.4부터 지원 중단 예정 표시. 우리는 3.5다.)

## 지키는 규칙 (어기면 테스트가 실패)
- 컨트롤러 → Repository 직접 호출 금지, 엔티티 직접 노출 금지 (`ArchitectureTest`)
- 오류는 `throw new ApiException(HttpStatus.CONFLICT, "QUOTE_CLOSED")` → 프론트 문구는 i18n 키 `...errors.QUOTE_CLOSED`를 ko/en 둘 다 추가 (`scripts/check-i18n.mjs`가 검사)
- 이벤트 기록이 필요한 단계(요청 생성, 견적 제출, 선택, 입금 확인, 완료, 후기)는 `docs/product/METRICS.md`의 이벤트 이름을 쓴다

## 하지 않는 것
- 테스트를 지우거나 `@Disabled`로 통과시키지 않는다.
- 아직 없는 도구를 가정하지 않는다: Testcontainers, JaCoCo 커버리지 기준은 아직 설정 안 됐다(H2로 테스트). 도입은 별도 작업으로 제안만 한다.

## 출처
ECC `skills/springboot-tdd` (MIT, affaan-m/everything-claude-code)를 고쳐 씀.
- 바꾼 것: Maven/예시 도메인(Market) → **Gradle wrapper, CleanMate 도메인(견적 요청·견적)**
- 바꾼 것: 단위 테스트 우선 → **HTTP 흐름 테스트 우선** (기존 `AuthFlowTest` 표준)
- 바꾼 것: `@MockBean` → `@MockitoBean` (Spring Boot 3.4+에서 `@MockBean` 지원 중단 예정)
- 추가: 마켓플레이스 권한 테스트(남의 데이터), 상태 전이, ApiException 코드 ↔ i18n 키 연결, 계약 재생성 단계
- 뺀 것: Testcontainers·JaCoCo 80% 강제 (아직 설정되지 않은 도구를 가정하지 않게)
