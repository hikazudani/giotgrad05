package com.lhjundi.EnergyMonitoringApplication.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import com.lhjundi.EnergyMonitoringApplication.model.device.*;
import com.lhjundi.EnergyMonitoringApplication.repository.DispositivoRespository;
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
@RequestMapping("dispositivos")
public class DispositivoController {

    @Autowired
    private DispositivoRespository repository;

    @PostMapping
    @Transactional
    public ResponseEntity cadastrar(@RequestBody @Valid DispositivoDTO dto, UriComponentsBuilder uriComponentsBuilder) {
        var dispositivo = new Dispositivo(dto);
        repository.save(dispositivo);
        var uri = uriComponentsBuilder.path("/dispositivos/{id}").buildAndExpand(dispositivo.getId()).toUri();
        return ResponseEntity.created(uri).body(new DetailDevicesDTO(dispositivo));
    }

    @GetMapping
    public ResponseEntity listar(Pageable pagination) {
        Page<Dispositivo> page = repository.findAll(pagination);
        return ResponseEntity.ok(page);
    }

    @GetMapping("{id}")
    public ResponseEntity getDeviceById(@PathVariable Long id) {
        Optional<Dispositivo> dispositivoOptional = repository.findById(id);
        if (dispositivoOptional.isPresent()) {
            Dispositivo dispositivo = dispositivoOptional.get();
            return ResponseEntity.ok(new DetailDevicesDTO(dispositivo));
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping
    @RequestMapping("relatorios")
    public ResponseEntity listarDispositivosAtivos() {
        List<ListDevicesDTO> list = repository.findAllByAtivoTrue()
                .stream()
                .map(ListDevicesDTO::new)
                .toList();
        return ResponseEntity.ok(list);
    }

    @PutMapping
    @Transactional
    public ResponseEntity update(@RequestBody @Valid UpdateDeviceDTO dto) {
        Dispositivo dispositivo = repository.getReferenceById(dto.id());
        dispositivo.atualizarInformacoes(dto);
        return ResponseEntity.ok(new DetailDevicesDTO(dispositivo));
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity delete(@PathVariable Long id) {
        Dispositivo dispositivo = repository.getReferenceById(id);
        dispositivo.excluir();
        return ResponseEntity.noContent().build();
    }
}
