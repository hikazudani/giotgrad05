package com.lhjundi.EnergyMonitoringApplication.model.device;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.Optional;

@Table(name = "dispositivos")
@Entity(name = "Dispositivo")
@Embeddable
@Getter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
public class Dispositivo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String descricao;
    private double tensao;
    private double potenciamax;
    private Boolean ativo;

    public Dispositivo(DispositivoDTO dto) {
        this.descricao = dto.descricao();
        this.tensao = dto.tensao();
        this.potenciamax = dto.potenciamax();
        this.ativo = true;
    }

    public void atualizarInformacoes(UpdateDeviceDTO dto){
        Optional<String> descricao = Optional.ofNullable(dto.descricao());
        Optional<Double> tensao = Optional.ofNullable(dto.tensao());
        Optional<Double> potenciamax = Optional.ofNullable(dto.potenciamax());
        descricao.ifPresent(s->this.descricao = s);
        tensao.ifPresent(s->this.tensao = s);
        potenciamax.ifPresent(s->this.potenciamax = s);
    }

    public void excluir(){
        this.ativo = false;
    }

    public Long getId() {
        return this.id;
    }

    public String getDescricao() {
        return this.descricao;
    }

    public double getTensao() {
        return this.tensao;
    }

    public double getPotenciamax() {
        return this.potenciamax;
    }
}
