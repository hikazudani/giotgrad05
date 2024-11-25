CREATE TABLE sensores (
   id SERIAL PRIMARY KEY,
   nome VARCHAR(255) NOT NULL,
   descricao TEXT,
   datainicio TIMESTAMP,
   limitecorrente DOUBLE PRECISION,
   ativo BOOLEAN DEFAULT true,
   id_usuario BIGINT NOT NULL REFERENCES usuarios(id),
   id_dispositivo BIGINT REFERENCES dispositivos(id)
);