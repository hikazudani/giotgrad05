FROM openjdk:23-jdk-slim

# Install Maven
RUN apt-get update && apt-get install -y maven

# Copy the project to Docker Container
COPY spring-package /springboot/spring-package

# Location where pom.xml file is located
WORKDIR /springboot/spring-package/EnergyMonitoringApplication-master

# Build Project with Maven
RUN mvn clean package -DskipTests

WORKDIR /springboot

EXPOSE 7015

# Run the project
ENTRYPOINT ["java", "-jar", "/springboot/spring-package/EnergyMonitoringApplication-master/target/EnergyMonitoringApplication-0.0.1-SNAPSHOT.jar"]