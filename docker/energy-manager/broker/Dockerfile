FROM eclipse-mosquitto:latest

WORKDIR /mosquitto/

COPY mosquitto.conf ./config/

# Default Mosquitto TLS port
EXPOSE 8883
# Port for Web-Socket
EXPOSE 9001

# Run Mosquitto in foreground
CMD ["mosquitto", "-c", "./config/mosquitto.conf"]
