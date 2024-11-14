package com.lhjundi.EnergyMonitoringApplication.model.device;

public record ListDevicesDTO(
        Long id,
        String descricao,
        double tensao,
        double potenciamax
) {
    public ListDevicesDTO(Dispositivo dispositivo){
        this(
                dispositivo.getId(),
                dispositivo.getDescricao(),
                dispositivo.getTensao(),
                dispositivo.getPotenciamax()
        );
    }
}
