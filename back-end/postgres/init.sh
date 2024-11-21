#!/bin/bash
set -e

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    CREATE USER user1 WITH PASSWORD '123456';
    CREATE DATABASE energy_monitoring_db;
    GRANT ALL PRIVILEGES ON DATABASE energy_monitoring_db TO user1;
EOSQL