FROM openjdk:23-jdk-slim

# Copy the project to Docker Container
COPY ./spring-package /springboot/spring-package/

# Location where gradlew file is located
WORKDIR /springboot/spring-package

# Make gradlew file executable
RUN chmod +x ./gradlew

# Build the project
RUN ./gradlew clean build

WORKDIR /springboot

EXPOSE 3001

# Run the project
ENTRYPOINT ["java", "-jar", "./spring-package/build/libs/gateway-service-0.0.1-SNAPSHOT.jar"]