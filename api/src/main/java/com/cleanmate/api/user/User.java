package com.cleanmate.api.user;

import jakarta.persistence.*;
import java.time.Instant;

// 엔티티: DB의 테이블 한 줄(행)을 자바 객체로 표현한 것. 이 클래스가 "users" 테이블이 됩니다.
@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String passwordHash; // 비밀번호 원문은 저장하지 않고 암호화(해시)해서 저장

    @Column(nullable = false)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    @Column(nullable = false)
    private Instant createdAt = Instant.now();

    protected User() {} // JPA가 요구하는 기본 생성자

    public User(String email, String passwordHash, String name, Role role) {
        this.email = email;
        this.passwordHash = passwordHash;
        this.name = name;
        this.role = role;
    }

    public Long getId() { return id; }
    public String getEmail() { return email; }
    public String getPasswordHash() { return passwordHash; }
    public String getName() { return name; }
    public Role getRole() { return role; }
    public Instant getCreatedAt() { return createdAt; }
}
