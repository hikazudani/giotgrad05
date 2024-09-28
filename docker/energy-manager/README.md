> [!NOTE]
> Para construir as imagens de docker use Docker-Compose:  

<br/>

## Port Mapping:
    front-end: `3000:3000`
    back-end: `3001:3001`
    Postgresql: `5432:5432`


> [!IMPORTANT]
> O nome da rede de cada container é o próprio nome (front-end, back-end, database), (i.e. ping database)

<br/>

### 1. Construir as imagens de Front e Back sem usar cache e colocar no background
`docker-compose up --no-cache -d`

<br/>

### 2. Parar o container (apenas para o serviço, não deleta as imagens)
`docker-compose down`

<br/>

### 3. Acessar cada container


3.1 Listar containers
`docker-compose ps`

<br/>

3.2 Executar bash/sh em um container
`docker exec -it <container-id> <sh|bash>`

<br/>

> [!TIP]
> Se desejar logar como root
`docker exec -it -u root <container-id> <sh|bash>`

