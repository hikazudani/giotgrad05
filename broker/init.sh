#!/bin/sh

# Lê o conteúdo diretamente dos secrets
MQTT_USER=$(cat /run/secrets/MQTT_USER)
MQTT_PASSWORD=$(cat /run/secrets/MQTT_PASSWORD)

# Configura o arquivo de senhas do Mosquitto
# O comando `mosquitto_passwd` é usado para criar o arquivo de senhas
mosquitto_passwd -b /mosquitto/config/password_file "$MQTT_USER" "$MQTT_PASSWORD"

# Inicia o Mosquitto
exec mosquitto -c /mosquitto/config/mosquitto.conf -v