Para rodar o container do Broker separadamente utilizar os seguintes comandos no diretório atual

Altere my_user e my_password por um usuário e senha de sua escolha (OBS.: esse usuário e senha será utilizado no gateway para comunicação com o broker)
```
echo "my_user" | docker secret create mqtt_user -

echo "my_password" | docker secret create mqtt_password -
```

```
docker build -t mosquitto-broker --build-arg MQTT_USER=my_user --build-arg MQTT_PASSWORD=my_password .
```