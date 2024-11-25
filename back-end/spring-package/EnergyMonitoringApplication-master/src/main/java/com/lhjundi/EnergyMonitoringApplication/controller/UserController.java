package com.lhjundi.EnergyMonitoringApplication.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import com.lhjundi.EnergyMonitoringApplication.model.user.*;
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
@RequestMapping("usuarios")
public class UserController {


    @Autowired
    private UsuarioRepository repository;

    @PostMapping
    @Transactional
    public ResponseEntity cadastrar(@RequestBody @Valid UsuarioDTO dto, UriComponentsBuilder uriComponentsBuilder) {
        var usuario = new Usuario(dto);
        repository.save(usuario);
        var uri = uriComponentsBuilder.path("/usuarios/{id}").buildAndExpand(usuario.getId()).toUri();
        return ResponseEntity.created(uri).body(new DetailUserDTO(usuario));
    }

    @PostMapping("login")
    public ResponseEntity buscarPorEmailESenha(@RequestBody BuscaUsuarioDTO dto) {
        Optional<Usuario> usuario = repository.findByEmailAndSenha(dto.email(), dto.senha());
        return usuario.map(u -> ResponseEntity.ok(new DetailUserDTO(u)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping
    public ResponseEntity listar(Pageable pagination) {
        Page<Usuario> page = repository.findAll(pagination);
        return ResponseEntity.ok(page);
    }

    @GetMapping("/{id}")
    public ResponseEntity getUserById(@PathVariable Long id) {
        Optional<Usuario> usuarioOptional = repository.findById(id);
        if (usuarioOptional.isPresent()) {
            Usuario usuario = usuarioOptional.get();
            return ResponseEntity.ok(new DetailUserDTO(usuario));
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping
    @RequestMapping("relatorios")
    public ResponseEntity listarUsuariosAtivos() {
        List<ListUsersDTO> list = repository.findAllByAtivoTrue()
                .stream()
                .map(ListUsersDTO::new)
                .toList();
        return ResponseEntity.ok(list);
    }

    @PutMapping
    @Transactional
    public ResponseEntity update(@RequestBody @Valid UpdateUserDTO dto) {
        Usuario usuario = repository.getReferenceById(dto.id());
        usuario.atualizarInformacoes(dto);
        return ResponseEntity.ok(new DetailUserDTO(usuario));
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity delete(@PathVariable Long id) {
        Usuario usuario = repository.getReferenceById(id);
        usuario.excluir();
        return ResponseEntity.noContent().build();
    }

}
