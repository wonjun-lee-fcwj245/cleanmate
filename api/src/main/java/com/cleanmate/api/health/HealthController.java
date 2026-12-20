package com.cleanmate.api.health;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

// 컨트롤러: 주소(URL)와 자바 메서드를 연결합니다.
// GET http://localhost:8080/api/health → {"status":"ok","service":"cleanmate-api"}
@RestController
public class HealthController {

    // Map 대신 레코드로 응답 모양을 고정하면 API 스펙(OpenAPI)에 필드가 정확히 나옵니다.
    public record HealthResponse(String status, String service) {}

    @GetMapping("/api/health")
    public HealthResponse health() {
        return new HealthResponse("ok", "cleanmate-api");
    }
}
