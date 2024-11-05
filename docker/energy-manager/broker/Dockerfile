FROM eclipse-mosquitto:latest

# Define o diretório de trabalho
WORKDIR /mosquitto/config

# Instala o OpenSSL para gerar os certificados
RUN apk update && apk add --no-cache openssl mosquitto-clients

# Copia o arquivo de configuração
COPY mosquitto.conf /mosquitto/config/mosquitto.conf

# Copia o script de inicialização
COPY init.sh /mosquitto/init.sh

# Torna o script de inicialização executável
RUN chmod +x /mosquitto/init.sh

# Default Mosquitto TLS port
EXPOSE 8883
# Port for Web-Socket
EXPOSE 9001

# Executa o script de inicialização
CMD ["/mosquitto/init.sh"]
