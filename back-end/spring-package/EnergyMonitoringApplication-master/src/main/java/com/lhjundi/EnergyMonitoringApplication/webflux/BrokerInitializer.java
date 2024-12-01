package com.lhjundi.EnergyMonitoringApplication.webflux;

import org.springframework.web.reactive.socket.WebSocketHandler;

public class BrokerInitializer {

    private final BrokerWebSocketClient brokerWebSocketClient;

    public BrokerInitializer(BrokerWebSocketClient brokerWebSocketClient) {
        this.brokerWebSocketClient = brokerWebSocketClient;
    }

    public void initialize() {
        WebSocketHandler handler = session -> {
            // Implementação do handler
            return session.send(session.receive().map(msg -> session.textMessage("Echo: " + msg.getPayloadAsText())));
        };
        brokerWebSocketClient.connect(handler).subscribe();
    }
}