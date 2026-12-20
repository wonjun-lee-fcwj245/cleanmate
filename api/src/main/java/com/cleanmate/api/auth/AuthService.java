package com.cleanmate.api.auth;

import com.cleanmate.api.auth.AuthDtos.*;
import com.cleanmate.api.common.ApiException;
import com.cleanmate.api.user.Role;
import com.cleanmate.api.user.User;
import com.cleanmate.api.user.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

// 서비스: 실제 업무 규칙이 들어가는 곳. (컨트롤러는 받아서 넘기기만 합니다)
@Service
public class AuthService {

    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthService(UserRepository users, PasswordEncoder encoder, JwtService jwt) {
        this.users = users;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    public AuthResponse signup(SignupRequest req) {
        // 관리자 계정은 화면에서 만들 수 없음 (직접 DB에서 지정)
        if (req.role() == Role.ADMIN) {
            throw new ApiException(HttpStatus.FORBIDDEN, "ROLE_NOT_ALLOWED");
        }
        String email = req.email().trim().toLowerCase();
        if (users.existsByEmail(email)) {
            throw new ApiException(HttpStatus.CONFLICT, "EMAIL_TAKEN");
        }
        User saved = users.save(
                new User(email, encoder.encode(req.password()), req.name().trim(), req.role()));
        return new AuthResponse(jwt.create(saved.getId(), saved.getRole()), UserResponse.from(saved));
    }

    public AuthResponse login(LoginRequest req) {
        User user = users.findByEmail(req.email().trim().toLowerCase())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_CREDENTIALS"));
        if (!encoder.matches(req.password(), user.getPasswordHash())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_CREDENTIALS");
        }
        return new AuthResponse(jwt.create(user.getId(), user.getRole()), UserResponse.from(user));
    }

    public UserResponse me(Long userId) {
        User user = users.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED"));
        return UserResponse.from(user);
    }
}
