package com.lhjundi.EnergyMonitoringApplication.repository;

import com.lhjundi.EnergyMonitoringApplication.model.sensor.Sensor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Collection;
import java.util.List;

public interface SensorRepository extends JpaRepository<Sensor, Long> {
    List<Sensor> findAllByAtivoTrue();
}
