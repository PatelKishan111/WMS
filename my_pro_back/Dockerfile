FROM eclipse-temurin:21-jdk-jammy

COPY target/*.jar app.jar

CMD ["java", "-jar", "/app.jar"]

#WORKDIR /app
#
#COPY target/DockerDemoApp-0.0.1-SNAPSHOT.jar app.jar
#
#EXPOSE 8080
#
## java jar app.jar
#ENTRYPOINT ["java","-jar","app.jar"]