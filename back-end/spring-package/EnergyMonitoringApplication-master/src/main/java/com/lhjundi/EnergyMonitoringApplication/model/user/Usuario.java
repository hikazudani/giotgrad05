package com.lhjundi.EnergyMonitoringApplication.model.user;

import com.lhjundi.EnergyMonitoringApplication.model.sensor.Sensor;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Objects;
import java.util.Optional;

@Table(name = "usuarios")
@Entity(name = "Usuario")
public class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nome;
    private String email;
    private String senha;
    private double consumomax;
    private Boolean ativo;

    @OneToMany(mappedBy = "usuario")
    private List<Sensor> sensores;

    public Usuario() {
    }

    public Usuario(UsuarioDTO dto) {
        this.ativo = true;
        this.nome = dto.nome();
        this.senha = dto.senha();
        this.consumomax = dto.consumomax();
        this.email = dto.email();
    }

    public Usuario(Long id, String nome, String email, String senha, double consumomax, Boolean ativo) {
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.senha = senha;
        this.consumomax = consumomax;
        this.ativo = ativo;
    }

    public void atualizarInformacoes(UpdateUserDTO dto) {
        Optional<String> nome = Optional.ofNullable(dto.nome());
        Optional<String> senha = Optional.ofNullable(dto.senha());
        Optional<Double> consumomax = Optional.of(dto.consumomax());
        nome.ifPresent(s -> this.nome = s);
        senha.ifPresent(s -> this.senha = s);
        consumomax.ifPresent(s -> this.consumomax = s);
    }

    public void excluir() {
        this.ativo = false;
    }

    @Override
    public String toString() {
        return "Usuario{" +
                "id=" + id +
                ", nome='" + nome + '\'' +
                ", email='" + email + '\'' +
                ", senha='" + senha + '\'' +
                ", consumomax=" + consumomax +
                ", ativo=" + ativo +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass()) return false;
        Usuario usuario = (Usuario) o;
        return Objects.equals(id, usuario.id);
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(id);
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getSenha() {
        return senha;
    }

    public void setSenha(String senha) {
        this.senha = senha;
    }

    public double getConsumomax() {
        return consumomax;
    }

    public void setConsumomax(double consumomax) {
        this.consumomax = consumomax;
    }

    public Boolean getAtivo() {
        return ativo;
    }

    public void setAtivo(Boolean ativo) {
        this.ativo = ativo;
    }
}
