package com.lhjundi.EnergyMonitoringApplication.model.user;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record BuscaUsuarioDTO(
        @NotBlank
        String email,

        @NotBlank
        @Email
        String senha

) {
}
