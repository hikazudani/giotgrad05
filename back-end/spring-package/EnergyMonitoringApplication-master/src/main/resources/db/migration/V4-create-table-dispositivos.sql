CREATE TABLE dispositivos (
    id BIGINT AUTO_INCREMENT,
    descricao VARCHAR(255) NOT NULL,
    tensao DOUBLE PRECISION NOT NULL,
    potenciamax NUMERIC(10,2) NOT NULL,
    ativo BOOLEAN,
    CONSTRAINT pk_dispositivos_id PRIMARY KEY (id)
);
