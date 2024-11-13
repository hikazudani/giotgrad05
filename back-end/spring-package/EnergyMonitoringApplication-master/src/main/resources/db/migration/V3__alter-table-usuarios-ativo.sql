ALTER TABLE usuarios
  ALTER COLUMN ativo TYPE boolean
  USING (ativo = 1);