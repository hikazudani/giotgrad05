ALTER TABLE usuarios ADD COLUMN ativo smallint;
UPDATE usuarios SET ativo = 1;


