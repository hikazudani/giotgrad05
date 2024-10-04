FROM openjdk:23-jdk

WORKDIR /springboot/

# Build the project
RUN mvn clean && mvn install

# Copy jar file from spring initializer
COPY ./spring-package/target/*.jar ./gateway-service.jar

EXPOSE 3001

ENTRYPOINT ["java", "-jar", "/springboot/gateway-service.jar"]