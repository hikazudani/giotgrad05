CREATE TABLE dispositivos (
    id BIGSERIAL PRIMARY KEY,
    descricao VARCHAR(255) NOT NULL,
    tensao DOUBLE PRECISION NOT NULL,
    potenciamax NUMERIC(10,2) NOT NULL,
    ativo BOOLEAN
);
