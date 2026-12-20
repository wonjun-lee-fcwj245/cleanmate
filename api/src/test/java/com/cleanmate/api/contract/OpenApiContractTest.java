package com.cleanmate.api.contract;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

// 백엔드 ↔ 프론트 "계약서"를 만듭니다.
// 1) 실행 중인 API에서 OpenAPI 스펙을 꺼내  2) 정렬해서  3) contracts/openapi.json 에 저장합니다.
// CI는 이 파일이 커밋된 내용과 다르면 실패합니다 → API를 바꾸고 계약을 갱신하지 않으면 PR이 막혀요.
@SpringBootTest
@AutoConfigureMockMvc
class OpenApiContractTest {

    @Autowired MockMvc mvc;

    @Test
    void API_스펙을_contracts_폴더에_저장한다() throws Exception {
        String raw = mvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);

        ObjectMapper mapper = new ObjectMapper()
                .enable(SerializationFeature.INDENT_OUTPUT)
                .enable(SerializationFeature.ORDER_MAP_ENTRIES_BY_KEYS);
        Object tree = mapper.readValue(raw, java.util.TreeMap.class);
        String pretty = mapper.writeValueAsString(tree) + "\n";

        Path out = Path.of(System.getProperty("openapi.output", "build/openapi.json"));
        Files.createDirectories(out.getParent());
        Files.writeString(out, pretty, StandardCharsets.UTF_8);
    }
}
