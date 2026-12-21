# 1단계(build): Gradle로 실행 가능한 jar를 만듭니다.
FROM eclipse-temurin:21-jdk AS build
WORKDIR /src
COPY gradlew settings.gradle build.gradle ./
COPY gradle gradle
RUN ./gradlew dependencies -q > /dev/null || true   # 의존성만 먼저 받아 캐시 (코드가 바뀌어도 재사용)
COPY src src
RUN ./gradlew bootJar -q -x test

# 2단계(run): JDK 없이 JRE만 있는 작은 이미지에 jar만 옮깁니다.
FROM eclipse-temurin:21-jre
WORKDIR /app
RUN useradd --system app
USER app
COPY --from=build /src/build/libs/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
