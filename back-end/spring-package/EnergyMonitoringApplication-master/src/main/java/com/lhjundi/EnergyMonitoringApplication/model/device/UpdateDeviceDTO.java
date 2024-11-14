package com.lhjundi.EnergyMonitoringApplication.model.device;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record UpdateDeviceDTO(
        @NotNull
        Long id,

        @NotBlank
        String descricao,

        @NotNull
        Double tensao,

        @NotNull
        Double potenciamax){

}
