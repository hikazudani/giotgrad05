FROM openjdk:23-jdk-slim

# Copy the project to Docker Container
#COPY ./springboot-package /springboot/springboot-package

COPY ./springboot-package/pom.xml /springboot/springboot-package

# Location where pom.xml file is located
WORKDIR /springboot/springboot-package

RUN cat pom.xml

# Build Project with Maven
#RUN apt-get update && apt-get install -y maven && mvn clean package -DskipTests

WORKDIR /springboot

EXPOSE 3001

# Run the project
ENTRYPOINT ["java", "-jar", "/springboot/springboot-package/target/gateway-service-0.0.1-SNAPSHOT.jar"]