package com.lhjundi.EnergyMonitoringApplication.model.sensor;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public record SensorDTO(
        @NotBlank
        String nome,

        @NotBlank
        String descricao,

        @NotNull
        LocalDateTime datainicio,

        @NotNull
        Double limitecorrente,

        @NotNull
        Long idUsuario,

        @NotNull
        Long idDispositivo
) {
}
