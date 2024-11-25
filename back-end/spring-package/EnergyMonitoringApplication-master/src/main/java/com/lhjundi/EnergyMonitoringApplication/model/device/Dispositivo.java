package com.lhjundi.EnergyMonitoringApplication.model.device;

import com.lhjundi.EnergyMonitoringApplication.model.sensor.Sensor;
import jakarta.persistence.*;


import java.util.Objects;
import java.util.Optional;

@Table(name = "dispositivos")
@Entity(name = "Dispositivo")
public class Dispositivo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String descricao;
    private double tensao;
    private double potenciamax;
    private Boolean ativo;

    @OneToOne(mappedBy = "dispositivo")
    private Sensor sensor;

    public Dispositivo() {
    }

    public Dispositivo(DispositivoDTO dto) {
        this.descricao = dto.descricao();
        this.tensao = dto.tensao();
        this.potenciamax = dto.potenciamax();
        this.ativo = true;
    }

    public Dispositivo(Long id, String descricao, double tensao, double potenciamax, Boolean ativo) {
        this.id = id;
        this.descricao = descricao;
        this.tensao = tensao;
        this.potenciamax = potenciamax;
        this.ativo = ativo;
    }

    public void atualizarInformacoes(UpdateDeviceDTO dto) {
        Optional<String> descricao = Optional.ofNullable(dto.descricao());
        Optional<Double> tensao = Optional.ofNullable(dto.tensao());
        Optional<Double> potenciamax = Optional.ofNullable(dto.potenciamax());
        descricao.ifPresent(s -> this.descricao = s);
        tensao.ifPresent(s -> this.tensao = s);
        potenciamax.ifPresent(s -> this.potenciamax = s);
    }

    public void excluir() {
        this.ativo = false;
    }

    @Override
    public String toString() {
        return "Dispositivo{" +
                "id=" + id +
                ", descricao='" + descricao + '\'' +
                ", tensao=" + tensao +
                ", potenciamax=" + potenciamax +
                ", ativo=" + ativo +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass()) return false;
        Dispositivo that = (Dispositivo) o;
        return Objects.equals(id, that.id);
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

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public double getTensao() {
        return tensao;
    }

    public void setTensao(double tensao) {
        this.tensao = tensao;
    }

    public double getPotenciamax() {
        return potenciamax;
    }

    public void setPotenciamax(double potenciamax) {
        this.potenciamax = potenciamax;
    }

    public Boolean getAtivo() {
        return ativo;
    }

    public void setAtivo(Boolean ativo) {
        this.ativo = ativo;
    }
}
