package com.lhjundi.EnergyMonitoringApplication.mqtt;

import org.eclipse.paho.client.mqttv3.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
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
import java.util.List;

@Service
public class MqttClientService implements MqttCallback {

    private static final Logger logger = LoggerFactory.getLogger(MqttClientService.class);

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

    @Value("${mqtt.broker.topics}")
    private List<String> topics;

    @PostConstruct
    public void init() throws Exception {
        connectToBroker(topics);
    }

    // Conecta ao broker MQTT e se inscreve nos tópicos
    public void connectToBroker(List<String> topics) throws Exception {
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

        for (String topic : topics) {
            mqttClient.subscribe(topic);  // Inscreve-se nos tópicos MQTT
            logger.info("Subscribed to MQTT topic: {}", topic);
        }
    }

    // Este método será chamado quando uma mensagem for recebida
    @Override
    public void messageArrived(String topic, MqttMessage message) throws Exception {
        String payload = new String(message.getPayload());
        logger.info("MQTT message received from topic {}: {}", topic, payload);
        // Inclui o tópico na mensagem
        String fullMessage = "{\"topic\": \"" + topic + "\", \"message\": \"" + payload + "\"}";
        messageProcessor.onNext(fullMessage);  // Envia para o Flux
    }

    // Quando a conexão for perdida
    @Override
    public void connectionLost(Throwable cause) {
        logger.error("MQTT connection lost: {}", cause.getMessage());
    }

    // Quando a mensagem for entregue
    @Override
    public void deliveryComplete(IMqttDeliveryToken token) {}

    // Expondo o Flux que o WebFlux pode consumir
    public Flux<String> getMessages() {
        return messageProcessor.publish().autoConnect();
    }
}
