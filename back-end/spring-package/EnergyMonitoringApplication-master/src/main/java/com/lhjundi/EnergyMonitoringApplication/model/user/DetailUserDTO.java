package com.lhjundi.EnergyMonitoringApplication.model.user;

public record DetailUserDTO(
        Long id,
        String nome,
        String email,
        double consumomax
) {
    public DetailUserDTO(Usuario usuario) {
        this(
                usuario.getId(),
                usuario.getNome(),
                usuario.getEmail(),
                usuario.getConsumomax()
        );
    }
}
