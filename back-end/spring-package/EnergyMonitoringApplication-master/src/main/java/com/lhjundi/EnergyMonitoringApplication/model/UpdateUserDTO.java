package com.lhjundi.EnergyMonitoringApplication.model;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record UpdateUserDTO(
        @NotNull
        Long id,

        @NotBlank
        String nome,

        @NotBlank
        String senha,

        @NotBlank
        double consumomax
) {
}
