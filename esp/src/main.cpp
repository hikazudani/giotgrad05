#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
#include <Arduino.h>
#include "EmonLib.h"

// Configurações do WiFi e MQTT
const char *ssid = "LASDPC-LAB";
const char *password = "L2sdpc2017";
const char *mqtt_server = "andromeda.lasdpc.icmc.usp.br";
const int mqtt_port = 5015; // Porta com TLS

// Credenciais do Mosquitto
const char *mqtt_user = "user";
const char *mqtt_password = "password";

// Certificado TLS
const char *ca_cert =
"-----BEGIN CERTIFICATE-----\n"
"MIIDrTCCApWgAwIBAgIUS1tn0/NwCkaGN0LTuOuQF8Et0TUwDQYJKoZIhvcNAQEL"
"BQAwZjELMAkGA1UEBhMCQlIxCzAJBgNVBAgMAlNQMRMwEQYDVQQHDApTYW8gQ2Fy"
"bG9zMRQwEgYDVQQKDAtJb1QgcHJvamVjdDEPMA0GA1UECwwGY2xpZW50MQ4wDAYD"
"VQQDDAV0ZXN0ZTAeFw0yNDExMjIxODUwMDNaFw0yOTExMjkxODUwMDNaMGYxCzAJ"
"BgNVBAYTAkJSMQswCQYDVQQIDAJTUDETMBEGA1UEBwwKU2FvIENhcmxvczEUMBIG"
"A1UECgwLSW9UIHByb2plY3QxDzANBgNVBAsMBmNsaWVudDEOMAwGA1UEAwwFdGVz"
"dGUwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQDKsyidjQtt/9/jLDxz"
"QF3jOA5Gef4nt46d1sFy2HpEoiYo2SHJ67M0eDNNokVCwRvfoo+WkfUiDsMRsZ4H"
"q5/tbODOqyvW2rik8R6wzx9Mbz1272HB7LXMO943QnBxQDVCo6G79lwyxYjnvPtm"
"IG4zLGUmE07Ut3HvyzwDODhvssQ6VSSCHNLGZmNHIh3muMoa8YEEbFq9s7999epl"
"hXvyVGp0HxbBMTPP1fqrmdczL17420BUBP2Rc31nea32nBdAD+CFqyt5KTGbXrPW"
"Uiu+CHoZ6rkm59pCP21Sp14MM/hcC5NAJYZDFXp+G9qr0R2BY/cXj6+RWGG1Rrx3"
"7RjvAgMBAAGjUzBRMB0GA1UdDgQWBBSO99uMSafUYxk4JW9MxbBpHgupCTAfBgNV"
"HSMEGDAWgBSO99uMSafUYxk4JW9MxbBpHgupCTAPBgNVHRMBAf8EBTADAQH/MA0G"
"CSqGSIb3DQEBCwUAA4IBAQAe39N/qZhGC3NSgGZhSWzp6z2RUBwG59vcu7Z5V96q"
"k8KnO7ww3H9XEGH0dEWcxzlDKUyFd/i5oRWvUqYWyLyEZ3TfVAZZaHqNgllVnKix"
"mRJNauJsB3agvHgq/agBZ4OGUWFEhk1bXygko0H02p4dZePjjGwQwE9U3sjqTFRF"
"nBlLHn2d5nM9kLgamcTV1SvIzlZncPPFV0GzN1zJSiKzw55VjtmAi0KdDADTdAZ1"
"OE2CGR0yd/c2jagceh1ppHnFspZbJASOpAjL4oIlD0GzYWRbqKPz6y20yzVJZggu"
"k7886aSPrd9lO2sxcdAZ8aBsSfcBdeSzT8tCoGgCNbxL"
"\n-----END CERTIFICATE-----";

// Tópico de publicação MQTT
const char *publish_topic_current = "sensor1/corrente";
const char *publish_topic_power = "sensor1/potencia";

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
    setup_wifi();
    espClient.setCACert(ca_cert);
    client.setServer(mqtt_server, mqtt_port);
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
    if (!client.connected())
    {
        reconnect();
    }
    client.loop();

    double Irms = SCT013.calcIrms(2500); // Aumente o número de amostras para estabilidade
    potencia = Irms * tensao;            // Calcula a potência instantânea

    // Formata os dados de corrente e potência como strings
    String currentData = String(Irms, 2);   // Corrente com 2 casas decimais
    String powerData = String(potencia); // Potência com 2 casas decimais

    // Publica corrente
    client.publish(publish_topic_current, currentData.c_str());
    // Publica potência
    client.publish(publish_topic_power, powerData.c_str());

    Serial.print("Corrente = ");
    Serial.print(Irms);
    Serial.println(" A");

    Serial.print("Potencia = ");
    Serial.print(potencia);
    Serial.println(" W\n");

    delay(1000); // Delay maior para facilitar a leitura
}