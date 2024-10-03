FROM eclipse-mosquitto:latest

RUN mkdir /mosquitto

WORKDIR /mosquitto/

COPY mosquitto.conf ./config/mosquitto.conf

# Default Mosquitto TLS port
EXPOSE 8883
# Port for Web-Socket
EXPOSE 9001

# Run Mosquitto in foreground
CMD ["mosquitto", "-c", "/config/mosquitto.conf"]
