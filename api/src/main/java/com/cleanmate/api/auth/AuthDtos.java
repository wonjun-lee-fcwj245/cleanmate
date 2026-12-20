package com.cleanmate.api.auth;

import com.cleanmate.api.user.Role;
import com.cleanmate.api.user.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

// DTO: 화면과 주고받는 데이터 모양. (엔티티를 그대로 내보내지 않기 위해 따로 둡니다)
public class AuthDtos {

    public record SignupRequest(
            @NotBlank @Email String email,
            @NotBlank @Size(min = 8, max = 72) String password,
            @NotBlank @Size(max = 50) String name,
            @NotNull Role role) {}

    public record LoginRequest(@NotBlank String email, @NotBlank String password) {}

    public record UserResponse(Long id, String email, String name, Role role) {
        public static UserResponse from(User u) {
            return new UserResponse(u.getId(), u.getEmail(), u.getName(), u.getRole());
        }
    }

    public record AuthResponse(String token, UserResponse user) {}
}
