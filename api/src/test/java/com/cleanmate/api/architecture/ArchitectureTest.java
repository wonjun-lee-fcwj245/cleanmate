package com.cleanmate.api.architecture;

import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses;

import com.tngtech.archunit.core.importer.ImportOption;
import com.tngtech.archunit.junit.AnalyzeClasses;
import com.tngtech.archunit.junit.ArchTest;
import com.tngtech.archunit.lang.ArchRule;
import jakarta.persistence.Entity;
import org.springframework.data.repository.Repository;
import org.springframework.web.bind.annotation.RestController;

// 구조 규칙을 "테스트"로 강제합니다. 에이전트가 규칙을 어기는 코드를 쓰면 빌드가 실패해요.
// 규칙을 추가할 때는 CLAUDE.md의 "백엔드 구조 규칙"에도 같이 적습니다.
@AnalyzeClasses(packages = "com.cleanmate.api", importOptions = ImportOption.DoNotIncludeTests.class)
class ArchitectureTest {

    // 컨트롤러는 Repository(DB)를 직접 부르지 않고 Service를 거칩니다.
    @ArchTest
    static final ArchRule 컨트롤러는_리포지토리를_직접_쓰지_않는다 = noClasses()
            .that().areAnnotatedWith(RestController.class)
            .should().dependOnClassesThat().areAssignableTo(Repository.class);

    // 엔티티(DB 테이블 클래스)는 화면으로 직접 내보내지 않고 DTO로 바꿔서 내보냅니다.
    @ArchTest
    static final ArchRule 컨트롤러는_엔티티를_직접_다루지_않는다 = noClasses()
            .that().areAnnotatedWith(RestController.class)
            .should().dependOnClassesThat().areAnnotatedWith(Entity.class);
}
