package com.lhjundi.EnergyMonitoringApplication.model.device;

public record DetailDevicesDTO(
        Long id,
        String descricao,
        double tensao,
        double potenciamax) {
    public DetailDevicesDTO(Dispositivo dispositivo){
        this(
                dispositivo.getId(),
                dispositivo.getDescricao(),
                dispositivo.getTensao(),
                dispositivo.getPotenciamax()
        );
    }
}
