package com.lhjundi.EnergyMonitoringApplication.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import com.lhjundi.EnergyMonitoringApplication.model.sensor.*;
import com.lhjundi.EnergyMonitoringApplication.repository.DispositivoRespository;
import com.lhjundi.EnergyMonitoringApplication.repository.SensorRepository;
import com.lhjundi.EnergyMonitoringApplication.repository.UsuarioRepository;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;


import java.util.List;
import java.util.Optional;


@RestController
@CrossOrigin(origins = "*")
@RequestMapping("sensores")
public class SensorController {

    @Autowired
    private SensorRepository sensorRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    DispositivoRespository dispositivoRespository;

    @PostMapping
    @Transactional
    public ResponseEntity cadastrar(@RequestBody @Valid SensorDTO dto, UriComponentsBuilder uriBuilder) {
        var usuario = usuarioRepository.getReferenceById(dto.idUsuario());
        var dispositivo = dto.idDispositivo() != null ?
                dispositivoRespository.getReferenceById(dto.idDispositivo()) : null;

        var sensor = new Sensor(dto);
        sensor.setUsuario(usuario);
        sensor.setDispositivo(dispositivo);

        sensorRepository.save(sensor);
        var uri = uriBuilder.path("/sensores/{id}").buildAndExpand(sensor.getId()).toUri();
        return ResponseEntity.created(uri).body(new DetailSensorDTO(sensor));
    }

    @GetMapping
    public ResponseEntity<Page<Sensor>> listar(Pageable pagination) {
        Page<Sensor> page = sensorRepository.findAll(pagination);
        return ResponseEntity.ok(page);
    }

    @GetMapping("/{id}")
    public ResponseEntity detalhar(@PathVariable Long id) {
        Optional<Sensor> sensor = sensorRepository.findById(id);
        return sensor.map(s -> ResponseEntity.ok(new DetailSensorDTO(s)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/relatorios")
    public ResponseEntity<List<ListSensorDTO>> listarSensoresAtivos() {
        return ResponseEntity.ok(sensorRepository.findAllByAtivoTrue()
                .stream()
                .map(ListSensorDTO::new)
                .toList());
    }

    @PutMapping
    @Transactional
    public ResponseEntity atualizar(@RequestBody @Valid UpdateSensorDTO dto) {
        var sensor = sensorRepository.getReferenceById(dto.id());

        if (dto.idUsuario() != null) {
            var usuario = usuarioRepository.getReferenceById(dto.idUsuario());
            sensor.setUsuario(usuario);
        }

        if (dto.idDispositivo() != null) {
            var dispositivo = dispositivoRespository.getReferenceById(dto.idDispositivo());
            sensor.setDispositivo(dispositivo);
        }

        sensor.atualizarInformacoes(dto);
        return ResponseEntity.ok(new DetailSensorDTO(sensor));
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity excluir(@PathVariable Long id) {
        var sensor = sensorRepository.getReferenceById(id);
        sensor.setAtivo(false);
        return ResponseEntity.noContent().build();
    }
}
