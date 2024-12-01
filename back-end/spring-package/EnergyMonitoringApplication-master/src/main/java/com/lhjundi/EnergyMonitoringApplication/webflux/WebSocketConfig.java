package com.lhjundi.EnergyMonitoringApplication.webflux;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.HandlerMapping;
import org.springframework.web.reactive.handler.SimpleUrlHandlerMapping;
import org.springframework.web.reactive.socket.WebSocketHandler;

import java.util.HashMap;
import java.util.Map;

@Configuration
public class WebSocketConfig {

    @Bean
    public WebSocketHandler webSocketHandler(BrokerWebSocketClient brokerWebSocketClient) {
        return new CustomWebSocketHandler(brokerWebSocketClient); // Passa o BrokerWebSocketClient corretamente
    }

    @Bean
    public HandlerMapping webSocketMapping(WebSocketHandler webSocketHandler) {
        Map<String, WebSocketHandler> map = new HashMap<>();
        map.put("/ws", webSocketHandler); // Mapeia a URL "/ws" para o handler

        SimpleUrlHandlerMapping mapping = new SimpleUrlHandlerMapping();
        mapping.setOrder(1); // Define a prioridade do mapeamento
        mapping.setUrlMap(map); // Define o mapa de URLs
        return mapping;
    }
}
