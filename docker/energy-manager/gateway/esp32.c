#include <WiFi.h>
#include <PubSubClient.h>

// WiFi credentials for comunicating with Broker
const char* ssid = "SSID";
const char* password = "PASSWORD";

// MQTT broker details (with TLS)
const char* mqtt_server = "broker_address";
const int mqtt_port = 8883; // For TLS

// TLS certificates
const char* ca_cert = \
"-----BEGIN CERTIFICATE-----\n" \
"-------->CERTIFICATE<--------" \
"-----END CERTIFICATE-----\n";

// Where Topics will be located
const char* publish_topic = "sensor/data";

// Sensor pin (example)
const int sensorPin = 32;

WiFiClientSecure espClient;
PubSubClient client(espClient);

void setup_wifi() {
  delay(10);
  Serial.println();
  Serial.print("Connecting to ");
  Serial.println(ssid);
  
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  Serial.println("");
  Serial.println("WiFi connected");
}

void reconnect() {
  while (!client.connected()) {
    Serial.print("Attempting MQTT connection...");
    
    if (client.connect("ESP32Client", mqtt_user, mqtt_password)) {
      Serial.println("connected");
    } else {
      Serial.print("failed, rc=");
      Serial.print(client.state());
      Serial.println(" try again in 5 seconds");
      delay(5000);
    }
  }
}

void setup() {
  Serial.begin(115200);
  
  // Setup WiFi
  setup_wifi();
  
  // Set CA certificate
  espClient.setCACert(ca_cert);
  
  // Set the MQTT server and port
  client.setServer(mqtt_server, mqtt_port);
  
  // Connect to MQTT broker
  reconnect();
}

void loop() {
  if (!client.connected()) {
    reconnect();
  }
  client.loop();

  // Read sensor value (analog value)
  int sensorValue = analogRead(sensorPin);
  
  // Convert to string and publish
  String sensorData = String(sensorValue);
  client.publish(publish_topic, sensorData.c_str());
  
  delay(5000);
}
