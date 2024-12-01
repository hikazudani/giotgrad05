package com.lhjundi.EnergyMonitoringApplication.mqtt;

import org.eclipse.paho.client.mqttv3.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import reactor.core.publisher.EmitterProcessor;
import reactor.core.publisher.Flux;

import javax.annotation.PostConstruct;

import javax.net.ssl.SSLContext;
import javax.net.ssl.SSLSocketFactory;
import javax.net.ssl.TrustManagerFactory;
import java.io.FileInputStream;
import java.security.KeyStore;
import java.security.cert.CertificateFactory;
import java.security.cert.X509Certificate;

@Service
public class MqttClientService implements MqttCallback {

    private final EmitterProcessor<String> messageProcessor = EmitterProcessor.create();
    private MqttClient mqttClient;
    private MqttConnectOptions options;

    @Value("${mqtt.broker.url}")
    private String brokerUrl;

    @Value("${mqtt.broker.ca.path}")
    private String caPath;

    @Value("${mqtt.broker.username}")
    private String username;

    @Value("${mqtt.broker.password}")
    private String password;

    @Value("${mqtt.broker.topic}")
    private String topic;

    @PostConstruct
    public void init() throws Exception {
        connectToBroker(topic);
    }

    // Conecta ao broker MQTT e se inscreve no tópico
    public void connectToBroker(String topic) throws Exception {
        mqttClient = new MqttClient(brokerUrl, MqttClient.generateClientId());
        options = new MqttConnectOptions();
        options.setCleanSession(true);
        options.setUserName(username);
        options.setPassword(password.toCharArray());

        // Configuração do SSL
        SSLContext sslContext = SSLContext.getInstance("TLSv1.2");
        TrustManagerFactory tmf = TrustManagerFactory.getInstance(TrustManagerFactory.getDefaultAlgorithm());
        KeyStore keyStore = KeyStore.getInstance(KeyStore.getDefaultType());
        keyStore.load(null, null);

        // Carrega o certificado CA
        CertificateFactory cf = CertificateFactory.getInstance("X.509");
        X509Certificate caCert = (X509Certificate) cf.generateCertificate(new FileInputStream(caPath));
        keyStore.setCertificateEntry("ca", caCert);

        tmf.init(keyStore);
        sslContext.init(null, tmf.getTrustManagers(), null);
        SSLSocketFactory sslSocketFactory = sslContext.getSocketFactory();
        options.setSocketFactory(sslSocketFactory);
        options.setHttpsHostnameVerificationEnabled(false);

        mqttClient.setCallback(this);
        mqttClient.connect(options);
        mqttClient.subscribe(topic);  // Inscreve-se no tópico MQTT
        System.out.println("Connected to MQTT broker and subscribed to topic: " + topic);
    }

    // Este método será chamado quando uma mensagem for recebida
    @Override
    public void messageArrived(String topic, MqttMessage message) throws Exception {
        String payload = new String(message.getPayload());
        System.out.println("MQTT message received: " + payload);
        messageProcessor.onNext(payload);  // Envia para o Flux
    }

    // Quando a conexão for perdida
    @Override
    public void connectionLost(Throwable cause) {
        System.err.println("Conexão MQTT perdida: " + cause.getMessage());
    }

    // Quando a mensagem for entregue
    @Override
    public void deliveryComplete(IMqttDeliveryToken token) {}

    // Expondo o Flux que o WebFlux pode consumir
    public Flux<String> getMessages() {
        return messageProcessor.publish().autoConnect();
    }
}
