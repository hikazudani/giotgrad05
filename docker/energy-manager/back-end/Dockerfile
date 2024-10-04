FROM openjdk:23-jdk

# Copy the project to Docker Container
COPY ./spring-package /springboot/

WORKDIR /springboot/spring-package

# Build the project
RUN mvn clean && mvn install

WORKDIR /springboot

EXPOSE 3001

# Run the project
ENTRYPOINT ["java", "-jar", "./spring-package/target/*.jar"]