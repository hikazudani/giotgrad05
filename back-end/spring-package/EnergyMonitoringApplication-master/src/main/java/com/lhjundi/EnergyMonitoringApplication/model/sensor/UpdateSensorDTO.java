package com.lhjundi.EnergyMonitoringApplication.model.sensor;

import com.lhjundi.EnergyMonitoringApplication.model.device.Dispositivo;
import com.lhjundi.EnergyMonitoringApplication.model.user.Usuario;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public record UpdateSensorDTO(
        @NotNull
        Long id,

        @NotBlank
        String nome,

        @NotBlank
        String descricao,

        @NotNull
        LocalDateTime datainicio,

        @NotNull
        Double limitecorrente,

        @NotNull
        Long idDispositivo,

        @NotNull
        Long idUsuario
) {
}
