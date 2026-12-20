package com.cleanmate.api.config;

import com.cleanmate.api.common.ErrorResponse;
import io.swagger.v3.core.converter.ModelConverters;
import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import java.util.ArrayList;
import org.springdoc.core.customizers.OpenApiCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

// API 스펙(OpenAPI) 설정. 이 스펙이 백엔드와 프론트 사이의 "계약서"입니다.
// contracts/openapi.json 으로 저장되고, 프론트는 여기서 타입을 자동 생성합니다.
@Configuration
public class OpenApiConfig {

    @Bean
    OpenAPI cleanmateOpenApi() {
        return new OpenAPI()
                .info(new Info().title("CleanMate API").version("v0"))
                .components(new Components().addSecuritySchemes("bearer",
                        new SecurityScheme().type(SecurityScheme.Type.HTTP).scheme("bearer").bearerFormat("JWT")))
                .addSecurityItem(new SecurityRequirement().addList("bearer"));
    }

    // 규칙: 이름이 ...Response 인 응답 DTO는 모든 필드가 "항상 있음(required)".
    // 이렇게 하면 프론트 타입이 `id?: number` 가 아니라 `id: number` 로 생성돼서 불필요한 null 검사가 사라져요.
    // 또 오류 응답 모양(ErrorResponse)도 계약서에 넣어 프론트가 같은 타입을 쓰게 합니다.
    @Bean
    OpenApiCustomizer responseFieldsRequired() {
        return openApi -> {
            var schemas = openApi.getComponents().getSchemas();
            ModelConverters.getInstance().read(ErrorResponse.class).forEach(schemas::putIfAbsent);
            schemas.forEach((name, schema) -> {
                if (name.endsWith("Response") && schema.getProperties() != null) {
                    schema.setRequired(new ArrayList<>(schema.getProperties().keySet()));
                }
            });
        };
    }
}
