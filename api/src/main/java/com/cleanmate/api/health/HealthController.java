package com.cleanmate.api.health;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

// 컨트롤러: 주소(URL)와 자바 메서드를 연결합니다.
// GET http://localhost:8080/api/health → {"status":"ok","service":"cleanmate-api"}
@RestController
public class HealthController {

    @GetMapping("/api/health")
    public Map<String, String> health() {
        return Map.of("status", "ok", "service", "cleanmate-api");
    }
}
