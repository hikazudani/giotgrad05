FROM eclipse-mosquitto:latest

# Define o diretório de trabalho
WORKDIR /mosquitto/config

RUN apk update && apk add openssl libwebsockets

# Copia o arquivo de configuração
COPY mosquitto.conf /mosquitto/config/mosquitto.conf

RUN touch /mosquitto/config/password_file
RUN chmod 0700 /mosquitto/config/password_file
RUN chown root:root /mosquitto/config/password_file

# Copia o script de inicialização
COPY init.sh /mosquitto/init.sh

# Torna o script de inicialização executável
RUN chmod +x /mosquitto/init.sh

# Default Mosquitto TLS port
EXPOSE 5015
# Port for Web-Socket
EXPOSE 9001

# Executa o script de inicialização
CMD ["/mosquitto/init.sh"]

