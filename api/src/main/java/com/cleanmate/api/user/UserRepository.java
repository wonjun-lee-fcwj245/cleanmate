package com.cleanmate.api.user;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

// 레포지토리: DB 조회·저장을 맡는 인터페이스. 메서드 이름만 쓰면 SQL은 Spring이 만들어 줍니다.
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
}
