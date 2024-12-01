package com.lhjundi.EnergyMonitoringApplication.webflux;

import org.springframework.web.reactive.socket.WebSocketHandler;
import org.springframework.web.reactive.socket.WebSocketSession;
import reactor.core.publisher.Mono;

public class CustomWebSocketHandler implements WebSocketHandler {

    private final BrokerWebSocketClient brokerWebSocketClient;

    public CustomWebSocketHandler(BrokerWebSocketClient brokerWebSocketClient) {
        this.brokerWebSocketClient = brokerWebSocketClient;
    }

    @Override
    public Mono<Void> handle(WebSocketSession session) {
        // Chama o método startMqttToWebSocket para começar a comunicação MQTT -> WebSocket
        System.out.println("WebSocket session established: " + session.getId());
        return brokerWebSocketClient.startMqttToWebSocket(session);
    }
}
