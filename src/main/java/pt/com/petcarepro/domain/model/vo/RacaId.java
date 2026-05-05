package pt.com.petcarepro.domain.model.vo;

import java.util.UUID;

public record RacaId(UUID valor) {
    public RacaId {
        if (valor == null) throw new IllegalArgumentException("RacaId não pode ser nulo");
    }

    public static RacaId of(UUID valor) {
        return new RacaId(valor);
    }

    public static RacaId of(String valor) {
        return new RacaId(UUID.fromString(valor));
    }
}
