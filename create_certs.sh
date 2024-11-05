#!/bin/bash

# Diretório onde os certificados serão armazenados
CERT_DIR="./certs"
mkdir -p $CERT_DIR

# Informações do certificado
COUNTRY="BR"
STATE="SP"
CITY="Sao Carlos"
ORGANIZATION="IoT project"
ORG_UNIT="OrgUnit"
CA_CN="CA"
BROKER_CN="broker"
BACKEND_CN="backend"

# Gerar a chave privada e o certificado da CA
openssl genpkey -algorithm RSA -out $CERT_DIR/ca.key
openssl req -x509 -new -nodes -key $CERT_DIR/ca.key -sha256 -days 365 \
  -subj "/C=$COUNTRY/ST=$STATE/L=$CITY/O=$ORGANIZATION/OU=$ORG_UNIT/CN=$CA_CN" \
  -out $CERT_DIR/ca.crt

# Gerar a chave privada e o CSR do broker
openssl genpkey -algorithm RSA -out $CERT_DIR/broker.key
openssl req -new -key $CERT_DIR/broker.key -out $CERT_DIR/broker.csr \
  -subj "/C=$COUNTRY/ST=$STATE/L=$CITY/O=$ORGANIZATION/OU=$ORG_UNIT/CN=$BROKER_CN"

# Assinar o CSR do broker com a CA
openssl x509 -req -in $CERT_DIR/broker.csr -CA $CERT_DIR/ca.crt -CAkey $CERT_DIR/ca.key -CAcreateserial \
  -out $CERT_DIR/broker.crt -days 365 -sha256

# Gerar a chave privada e o CSR do backend
openssl genpkey -algorithm RSA -out $CERT_DIR/backend.key
openssl req -new -key $CERT_DIR/backend.key -out $CERT_DIR/backend.csr \
  -subj "/C=$COUNTRY/ST=$STATE/L=$CITY/O=$ORGANIZATION/OU=$ORG_UNIT/CN=$BACKEND_CN"

# Assinar o CSR do backend com a CA
openssl x509 -req -in $CERT_DIR/backend.csr -CA $CERT_DIR/ca.crt -CAkey $CERT_DIR/ca.key -CAcreateserial \
  -out $CERT_DIR/backend.crt -days 365 -sha256

# Limpar arquivos temporários
rm $CERT_DIR/*.csr

echo "Certificados gerados em $CERT_DIR:"
ls -l $CERT_DIR