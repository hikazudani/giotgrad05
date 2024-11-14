package com.lhjundi.EnergyMonitoringApplication.model.user;

public record ListUsersDTO(
        Long id,
        String email,
        double consumomax
) {
    public ListUsersDTO(Usuario usuario) {
        this(
                usuario.getId(),
                usuario.getNome(),
                usuario.getConsumomax()
        );
    }
}
