package com.lhjundi.EnergyMonitoringApplication.repository;

import com.lhjundi.EnergyMonitoringApplication.model.device.Dispositivo;
import com.lhjundi.EnergyMonitoringApplication.model.user.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DispositivoRespository
        extends JpaRepository<Dispositivo, Long> {
    List<Dispositivo> findAllByAtivoTrue();
}
