package com.lhjundi.EnergyMonitoringApplication.webflux;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import reactor.core.publisher.Flux;
import org.springframework.web.bind.annotation.RestController;
import javax.annotation.PostConstruct;

import com.lhjundi.EnergyMonitoringApplication.mqtt.MqttClientService;

@RestController
@RequestMapping("/mqtt")
public class MqttWebSocketController {

    private final BrokerWebSocketClient brokerWebSocketClient;
    private final MqttClientService mqttClientService;

    public MqttWebSocketController(BrokerWebSocketClient brokerWebSocketClient, MqttClientService mqttClientService) {
        this.brokerWebSocketClient = brokerWebSocketClient;
        this.mqttClientService = mqttClientService;
    }

    @GetMapping(value = "/dados", produces = "text/event-stream")
    public Flux<String> getMqttMessages() {
        // Este Flux será emitido continuamente para os clientes via SSE
        return mqttClientService.getMessages();
    }

    // Método para iniciar a comunicação WebSocket
    @PostConstruct
    public void init() {
        // Conecta-se ao broker MQTT e inicia a transmissão para o WebSocket
        brokerWebSocketClient.startMqttToWebSocket();
    }
}
