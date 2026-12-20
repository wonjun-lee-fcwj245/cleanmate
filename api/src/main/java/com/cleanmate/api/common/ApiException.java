package com.cleanmate.api.common;

import org.springframework.http.HttpStatus;

// 우리가 의도적으로 던지는 오류. code는 화면(Next.js)이 문구를 고를 때 씁니다.
public class ApiException extends RuntimeException {
    private final String code;
    private final HttpStatus status;

    public ApiException(HttpStatus status, String code) {
        super(code);
        this.code = code;
        this.status = status;
    }

    public String getCode() { return code; }
    public HttpStatus getStatus() { return status; }
}
