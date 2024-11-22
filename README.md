# giotgrad05
Repositório do Grupo05

> [!NOTE]
> Para construir as imagens de docker use Docker-Compose

<br/>

# Como fazer tudo

## Port Mapping:
    broker: `5015:5015`
    front-end: `6015:6015`
    back-end: `3001:3001`
    database: `7015:7015`


> [!IMPORTANT]
> O nome da rede de cada container é o próprio nome (front-end, back-end, database), (i.e. ping database)

<br/>

### 1. Gerenciar certificados
O arquivo `create_certs.sh` gera as chaves e certificados assinados.

Tornar script executável:
```
chmod +x create_certs.sh
```
Executar:
```
sudo ./create_certs.sh <IP ou Domínio do servidor>
```
### 2. Construir as imagens de Front e Back sem usar cache e rodar
```
docker compose build --no-cache
docker compose up
```

<br/>

### 3. Parar o container (apenas para o serviço, não deleta as imagens)
`docker-compose down`

<br/>

### 4. Acessar cada container


3.1 Listar containers
`docker-compose ps`

<br/>

3.2 Executar bash/sh em um container
`docker exec -it <container-id> <sh|bash>`

<br/>

> [!TIP]
> Se desejar logar como root
`docker exec -it -u root <container-id> <sh|bash>`

