package com.lhjundi.EnergyMonitoringApplication.webflux;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.reactive.socket.WebSocketSession;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/ws")
public class WebSocketController {

    private final BrokerWebSocketClient brokerWebSocketClient;

    // Injeção de dependência do BrokerWebSocketClient
    public WebSocketController(BrokerWebSocketClient brokerWebSocketClient) {
        this.brokerWebSocketClient = brokerWebSocketClient;
    }

    @GetMapping("/info")
    public Mono<String> getInfo() {
        return Mono.just("WebSocket is configured");
    }
}
