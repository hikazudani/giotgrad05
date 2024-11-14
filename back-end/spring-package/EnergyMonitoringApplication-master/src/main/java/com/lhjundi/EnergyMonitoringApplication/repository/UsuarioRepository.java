package com.lhjundi.EnergyMonitoringApplication.repository;

import com.lhjundi.EnergyMonitoringApplication.model.user.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    List<Usuario> findAllByAtivoTrue();

}
