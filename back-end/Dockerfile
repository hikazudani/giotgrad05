FROM openjdk:23-jdk-slim

# Install Maven
RUN apt-get update && apt-get install -y maven

# Location where pom.xml file is located
WORKDIR /springboot

# Copy the project to Docker Container
COPY ./spring-package/EnergyMonitoringApplication-master /springboot/EnergyMonitoringApplication-master

# Alterar para o diretório do projeto onde está o pom.xml
WORKDIR /springboot/EnergyMonitoringApplication-master

# Build Project with Maven
RUN mvn clean package -DskipTests

EXPOSE 7015

# Run the project
ENTRYPOINT ["java", "-jar", "/springboot/EnergyMonitoringApplication-master/target/EnergyMonitoringApplication-0.0.1-SNAPSHOT.jar"]