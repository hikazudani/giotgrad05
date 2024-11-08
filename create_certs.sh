#!/bin/bash

# Verifica se o endereço IP foi fornecido como argumento
if [ -z "$1" ]; then
  echo "Uso: $0 <BROKER_IP>"
  exit 1
fi

# Endereço IP do broker passado como argumento
IP=$1

# Diretório onde os certificados serão armazenados
CERT_DIR="./certs"
mkdir -p $CERT_DIR

# Informações do certificado
COUNTRY="BR"
STATE="SP"
CITY="Sao Carlos"
ORGANIZATION="IoT project"
ORG_UNIT_CA="client"
ORG_UNIT_BROKER="broker"
CA_CN="teste"
BROKER_CN=$IP
BACKEND_CN=$IP
EMAIL=teste@email.com

# Gerar a chave privada
openssl genrsa -out $CERT_DIR/ca.key 2048

# Gerar certificado CA usando o ca.key
openssl req -x509 -new -days 1833 -key $CERT_DIR/ca.key -out $CERT_DIR/ca.crt \
  -subj "/C=$COUNTRY/ST=$STATE/L=$CITY/O=$ORGANIZATION/OU=$ORG_UNIT_CA/CN=$CA_CN"

# Gerar chave privada do broker
openssl genrsa -out $CERT_DIR/broker.key 2048

# Solicitação do certificado do broker
openssl req -new -out $CERT_DIR/broker.csr -key $CERT_DIR/broker.key \
  -subj "/C=$COUNTRY/ST=$STATE/L=$CITY/O=$ORGANIZATION/OU=$ORG_UNIT_BROKER/CN=$BROKER_CN"

# Gerar certificado do broker
openssl x509 -req -in $CERT_DIR/broker.csr -CA $CERT_DIR/ca.crt -CAkey $CERT_DIR/ca.key -CAcreateserial -out $CERT_DIR/broker.crt -days 360

echo "Certificados gerados em $CERT_DIR:"
ls -l $CERT_DIR