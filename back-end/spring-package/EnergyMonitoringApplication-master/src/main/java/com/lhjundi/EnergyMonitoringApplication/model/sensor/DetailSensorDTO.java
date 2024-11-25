package com.lhjundi.EnergyMonitoringApplication.model.sensor;

import java.time.LocalDateTime;

public record DetailSensorDTO(
        Long id,
        String nome,
        String descricao,
        LocalDateTime datainicio,
        Double limitecorrente) {

    public DetailSensorDTO(Sensor sensor) {
        this(
                sensor.getId(),
                sensor.getNome(),
                sensor.getDescricao(),
                sensor.getDatainicio(),
                sensor.getLimitecorrente()
        );
    }
}