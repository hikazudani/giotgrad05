CREATE TABLE usuarios (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    nome VARCHAR(100) NOT NULL,
    senha VARCHAR(255) NOT NULL,
    consumomax NUMERIC(10, 2) NOT NULL,
    CONSTRAINT uq_usuario_email UNIQUE(email)
);