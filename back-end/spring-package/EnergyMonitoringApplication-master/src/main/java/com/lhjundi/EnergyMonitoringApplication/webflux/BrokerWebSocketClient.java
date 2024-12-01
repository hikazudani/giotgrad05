package com.lhjundi.EnergyMonitoringApplication.webflux;

import com.lhjundi.EnergyMonitoringApplication.mqtt.MqttClientService;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.socket.WebSocketSession;
import reactor.core.publisher.Mono;

@Component
public class BrokerWebSocketClient {

    private final MqttClientService mqttClientService;

    public BrokerWebSocketClient(MqttClientService mqttClientService) {
        this.mqttClientService = mqttClientService;
    }

    public Mono<Void> startMqttToWebSocket(WebSocketSession session) {
        return session.send(
            mqttClientService.getMessages()
                .map(message -> {
                    return session.textMessage(message);
                })
        );
    }
}
