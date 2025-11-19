# Stage 1: Build the application
FROM gradle:8.7-jdk17-alpine AS build
WORKDIR /home/gradle/src
COPY build.gradle settings.gradle /home/gradle/src/
COPY gradle ./gradle
COPY gradlew .
COPY src ./src
RUN ./gradlew build -x test --no-daemon

# Stage 2: Create the final image
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app
COPY --from=build /home/gradle/src/build/libs/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
