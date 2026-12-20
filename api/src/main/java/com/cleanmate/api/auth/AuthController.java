package com.cleanmate.api.auth;

import com.cleanmate.api.auth.AuthDtos.*;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/auth/signup")
    public AuthResponse signup(@Valid @RequestBody SignupRequest req) {
        return authService.signup(req);
    }

    @PostMapping("/auth/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest req) {
        return authService.login(req);
    }

    // 로그인한 사용자 자신의 정보. 토큰이 없으면 401.
    @GetMapping("/me")
    public UserResponse me(Authentication authentication) {
        return authService.me((Long) authentication.getPrincipal());
    }
}
