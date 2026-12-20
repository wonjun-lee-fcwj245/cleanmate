package com.cleanmate.api.common;

// 모든 오류 응답의 모양: {"code": "EMAIL_TAKEN"}
// 레코드로 두면 OpenAPI 스펙에 이 모양이 그대로 실려서, 프론트도 같은 타입을 쓰게 됩니다.
public record ErrorResponse(String code) {}
