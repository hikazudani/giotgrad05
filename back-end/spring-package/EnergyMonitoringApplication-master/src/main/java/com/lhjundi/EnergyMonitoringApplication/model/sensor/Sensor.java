package com.lhjundi.EnergyMonitoringApplication.model.sensor;

import com.lhjundi.EnergyMonitoringApplication.model.device.Dispositivo;
import com.lhjundi.EnergyMonitoringApplication.model.user.Usuario;
import jakarta.persistence.*;

import java.time.LocalDateTime;
import java.util.Objects;
import java.util.Optional;

@Table(name = "sensores")
@Entity(name = "Sensor")
public class Sensor {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nome;
    private String descricao;
    private LocalDateTime datainicio;
    private double limitecorrente;
    private Boolean ativo;

    @ManyToOne
    @JoinColumn(name = "id_usuario", nullable = false)
    private Usuario usuario;

    @OneToOne
    @JoinColumn(name = "id_dispositivo")
    private Dispositivo dispositivo;

    public Sensor() {
    }

    public Sensor(SensorDTO dto) {
        this.nome = dto.nome();
        this.descricao = dto.descricao();
        this.datainicio = dto.datainicio();
        this.limitecorrente = dto.limitecorrente();
        this.ativo = true;
    }

    public Sensor(Long id, String nome, String descricao, LocalDateTime datainicio, double limitecorrente, Boolean ativo, Usuario usuario, Dispositivo dispositivo) {
        this.id = id;
        this.nome = nome;
        this.descricao = descricao;
        this.datainicio = datainicio;
        this.limitecorrente = limitecorrente;
        this.ativo = ativo;
        this.usuario = usuario;
        this.dispositivo = dispositivo;
    }

    public void atualizarInformacoes(UpdateSensorDTO dto) {
        Optional.ofNullable(dto.nome()).ifPresent(s -> this.nome = s);
        Optional.ofNullable(dto.descricao()).ifPresent(s -> this.descricao = s);
        Optional.ofNullable(dto.datainicio()).ifPresent(s -> this.datainicio = s);
        Optional.ofNullable(dto.limitecorrente()).ifPresent(s -> this.limitecorrente = s);
    }

    @Override
    public String toString() {
        return "Sensor{" +
                "id=" + id +
                ", nome='" + nome + '\'' +
                ", descricao='" + descricao + '\'' +
                ", datainicio=" + datainicio +
                ", limitecorrente=" + limitecorrente +
                ", ativo=" + ativo +
                ", usuario=" + usuario +
                ", dispositivo=" + dispositivo +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass()) return false;
        Sensor sensor = (Sensor) o;
        return Objects.equals(id, sensor.id);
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

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public LocalDateTime getDatainicio() {
        return datainicio;
    }

    public void setDatainicio(LocalDateTime datainicio) {
        this.datainicio = datainicio;
    }

    public double getLimitecorrente() {
        return limitecorrente;
    }

    public void setLimitecorrente(double limitecorrente) {
        this.limitecorrente = limitecorrente;
    }

    public Boolean getAtivo() {
        return ativo;
    }

    public void setAtivo(Boolean ativo) {
        this.ativo = ativo;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }

    public Dispositivo getDispositivo() {
        return dispositivo;
    }

    public void setDispositivo(Dispositivo dispositivo) {
        this.dispositivo = dispositivo;
    }
}
