# giotgrad05
Repositório do Grupo05

## Port Mapping:
    broker: 5015:5015
    front-end: 6015:6015
    back-end: 7015:7015
    database: 5432:5432

# Como fazer tudo

## 1 Configuração de certificados

### 1.1 Caso seja necessário configurar os certificados para a utilização do protocolo TLS
*(OBS.: os certificados já estão gerados no servidor andromeda na VM de nosso grupo, não é necessário gerá-los novamente)*

O arquivo `create_certs.sh` gera as chaves e certificados assinados.

Tornar script executável:
```
chmod +x create_certs.sh
```
Executar:
```
sudo ./create_certs.sh <IP ou Domínio do servidor>
```

Visualizar:

```
cat caminho/do/projeto/certs/ca.crt
```

### 1.2 Atualizar variável do certificado no código da ESP32
Caso seja necessário gerar os certificados será preciso atualizar a váriável `ca_cert` dentro do código da ESP32 em [/esp/src/main.cpp](https://github.com/ICMC-SSC0952-2024/giotgrad05/blob/main/esp/src/main.cpp)

## 2. Subir containers
Foi configurado o projeto na VM do servidor andromeda na pasta /home/giotgrad05/app/ então basta acessá-la e rodar os seguintes comandos:
```
docker compose build
docker compose up
```

## 3. Configurar circuito que está acoplado ao sensor e à ESP 32

Seguindo a imagem, será preciso conectar 3 cabos jumper na ESP:
- Para energisar a protoboard é necessário que o cabo **roxo** esteja no pino **3v3**;
- Para o caminho de retorno da corrente elétrica no circuito da ESP é necessário conectar o cabo **preto** ao pino **GND**;
- Para receber a informação gerada pelo sensor o cabo **laranja** deve estar conectado ao pino **VP**
- O sensor deve estar conectado a um fio que passe corrente *(OBS.: O sensor não pode estar acoplado a dois fios que passem corrente positiva e negativa, pois um campo elétrico iria cancelar o outro e o sensor não mediria nada)*;
- O sensor está acoplado a dois jumpers um **branco** que deve **estar entre os resistores** e outro **cinza** que deve estar **entre o capacitor e o cabo laranja**;
- Vale ressaltar que um dos resistores está ligado ao barramento terra da protoboard e o capacitor também;

![sistema-implantado](https://github.com/user-attachments/assets/59462497-057c-45c1-9253-41e9b512fb19)

Após configurar o circuito ligue a ESP32 a energia, e caso a ESP32 não esteja com o código necessário para rodar o sistema, veja o tutorial [aqui](https://github.com/ICMC-SSC0952-2024/giotgrad05/blob/main/esp/README.md)

<br/>

### 4. Baixar containers

```
docker compose down
```
