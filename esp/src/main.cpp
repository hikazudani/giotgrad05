#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
#include <Arduino.h>
#include "EmonLib.h"

// Configurações do WiFi e MQTT
const char *ssid = "nome_wifi";
const char *password = "senha_wifi";
const char *mqtt_server = "andromeda.lasdpc.icmc.usp.br";
const int mqtt_port = 5015; // Porta com TLS

// Credenciais do Mosquitto
const char *mqtt_user = "user";
const char *mqtt_password = "password";

// Certificado TLS
const char *ca_cert =
"-----BEGIN CERTIFICATE-----\n"
"MIIDrTCCApWgAwIBAgIUC+sQRhWYGy/D85LgwxCjfUR11bowDQYJKoZIhvcNAQEL"
"BQAwZjELMAkGA1UEBhMCQlIxCzAJBgNVBAgMAlNQMRMwEQYDVQQHDApTYW8gQ2Fy"
"bG9zMRQwEgYDVQQKDAtJb1QgcHJvamVjdDEPMA0GA1UECwwGY2xpZW50MQ4wDAYD"
"VQQDDAV0ZXN0ZTAeFw0yNDExMTIxODE2NDNaFw0yOTExMTkxODE2NDNaMGYxCzAJ"
"BgNVBAYTAkJSMQswCQYDVQQIDAJTUDETMBEGA1UEBwwKU2FvIENhcmxvczEUMBIG"
"A1UECgwLSW9UIHByb2plY3QxDzANBgNVBAsMBmNsaWVudDEOMAwGA1UEAwwFdGVz"
"dGUwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQCnaORe3N5K7/4bLOvR"
"JQ9NDT9LVzj/DV11ihXyTo25+xU3SCB7yOQ+KZLoaSfXOc3ZSdPb/bXB1M0do91q"
"VnPd5Oxce+dpTF+A0UOwfGKYwj+2yOaQlvQwiGmGnfGGXVgmTR8uU3kzJfeb378r"
"DlEzxK+XOFdIsxzPiRVOvK3MtwWPE9BIv0S5kBg8mgChVRJXhWhEtuJ5wHxsDcg5"
"Dlk9MiAkyITmdyvcgFsiXLQ/YmYi7NYetKKM64qdXsD8nBD1n5x8yzl4/1xvVIrK"
"7ZSZHJDIywlBH+ox+aBamSd/cX7UhdjVgDR+drv0pW0DbBUP3C4jHP38MJ7EvZ9n"
"/Mm7AgMBAAGjUzBRMB0GA1UdDgQWBBRBZrrgWy2VIbiqpf11170hT6SKMzAfBgNV"
"HSMEGDAWgBRBZrrgWy2VIbiqpf11170hT6SKMzAPBgNVHRMBAf8EBTADAQH/MA0G"
"CSqGSIb3DQEBCwUAA4IBAQBGMf9vNe/gYb0tmPHoc1nyyRaEgi9FVsmpRWL2IuVD"
"1Ebq8vKtnwUEg0SNL3cSp9BJbCHNzdUhXaR73Bve6CdifjKukUrlxK2FhU4EImYi"
"CY5Gti3YIh4cb+tJtYgPQhrl8rKYIlvJf6+vZg2aiTFiNBxg/mCdzPMvaG/MUbmD"
"k6O/6eNjGmZX1i4VkTMFJqKFRfGRDHG/ljIrBnH56fgARETFNpo0yEO8xilEyTCZ"
"GPptBXJrSQyt5Ea90K5KW0zgD3XdRmZYxn36fxv8JGCJfy+RvlLDU+abL9I9qIi0"
"QhtyOh+6eg32022hGZDMD4KWsQXZ7VbF7hmmr9LdRqc9"
"-----END CERTIFICATE-----";

// Tópico de publicação MQTT
const char *publish_topic_current = "sensor/corrente";
const char *publish_topic_power = "sensor/potencia";

// Variáveis para o sensor de corrente e potência
EnergyMonitor SCT013;
int pinSCT = 36; // Pino analógico conectado ao SCT-013
int tensao = 127;
int potencia;
double ICAL = 20.0; // Constante de calibração para 20A/1V

// Variáveis de WiFi e MQTT
WiFiClientSecure espClient;
PubSubClient client(espClient);

void setup_wifi()
{
    delay(10);
    Serial.print("Conectando a ");
    Serial.println(ssid);

    WiFi.begin(ssid, password);
    while (WiFi.status() != WL_CONNECTED)
    {
        delay(500);
        Serial.print(".");
    }
    Serial.println("\nWiFi conectado");
}

void setup()
{
    Serial.begin(115200);
    analogReadResolution(12); // Ajusta para 10 bits, como no Arduino
    SCT013.current(pinSCT, ICAL);
    // setup_wifi();
    // espClient.setCACert(ca_cert);
    // client.setServer(mqtt_server, mqtt_port);
}

void reconnect()
{
    while (!client.connected())
    {
        Serial.print("Conectando ao MQTT...");
        if (client.connect("ESP32Client", mqtt_user, mqtt_password))
        {
            Serial.println("conectado");
        }
        else
        {
            Serial.print("falha, rc=");
            Serial.print(client.state());
            Serial.println(" tentando novamente em 5 segundos");
            delay(5000);
        }
    }
}

void loop()
{   
    // Conectando ao servidor MQTT Mosquitto
    // if (!client.connected())
    // {
    //     reconnect();
    // }
    // client.loop();

    double Irms = SCT013.calcIrms(2500); // Aumente o número de amostras para estabilidade
    potencia = Irms * tensao;            // Calcula a potência instantânea

    // Formata os dados de corrente e potência como strings
    String currentData = String(Irms, 2);   // Corrente com 2 casas decimais
    String powerData = String(potencia); // Potência com 2 casas decimais

    // Publica corrente
    // client.publish(publish_topic_current, currentData.c_str());
    // // Publica potência
    // client.publish(publish_topic_power, powerData.c_str());

    Serial.print("Corrente = ");
    Serial.print(Irms);
    Serial.println(" A");

    Serial.print("Potencia = ");
    Serial.print(potencia);
    Serial.println(" W\n");

    delay(1000); // Delay maior para facilitar a leitura
}