package com.lhjundi.EnergyMonitoringApplication.webflux;

import com.lhjundi.EnergyMonitoringApplication.mqtt.MqttClientService;
import com.lhjundi.EnergyMonitoringApplication.mqtt.MqttClientService;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.socket.client.ReactorNettyWebSocketClient;
import org.springframework.web.reactive.socket.client.WebSocketClient;
import org.springframework.web.reactive.socket.WebSocketHandler;
import org.springframework.web.reactive.socket.WebSocketSession;
import reactor.core.publisher.Mono;

import javax.annotation.PostConstruct;
import java.net.URI;

@Component
public class BrokerWebSocketClient {

    private final WebSocketClient webSocketClient;
    private final MqttClientService mqttClientService;

    @Value("${mqtt.broker.url}")
    private String brokerUrl;

    @Value("${mqtt.broker.protocol}")
    private String subProtocol;

    @Value("${websocket.url}")
    private String webSocketUrl;

    public BrokerWebSocketClient(MqttClientService mqttClientService) {
        this.webSocketClient = new ReactorNettyWebSocketClient();
        this.mqttClientService = mqttClientService;
    }

    // Método para conectar ao WebSocket com o handler adequado
    public Mono<Void> connect(WebSocketHandler handler) {
        return webSocketClient.execute(
            URI.create(webSocketUrl),
            session -> handler.handle(session)
                .then()
                .doOnTerminate(() -> System.out.println("Conexão WebSocket finalizada"))
                .doOnError(error -> System.err.println("Erro na conexão WebSocket: " + error.getMessage()))
        );
    }

    public void startMqttToWebSocket() {
        mqttClientService.getMessages()
            .doOnNext(message -> {
                System.out.println("Recebido do MQTT: " + message);
                WebSocketHandler handler = session -> {
                    System.out.println("Enviando mensagem para WebSocket: " + message);
                    return session.send(Mono.just(session.textMessage(message)));
                };
                connect(handler).subscribe();
            })
            .subscribe();
    }

    @PostConstruct
    public void init() throws Exception {
        try {
            mqttClientService.connectToBroker("sensor1/corrente");
        } catch (MqttException e) {
            e.printStackTrace();
        }
    }
}
