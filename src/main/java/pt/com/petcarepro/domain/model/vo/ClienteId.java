// ClienteId.java
package pt.com.petcarepro.domain.model.vo;

import java.util.UUID;

public record ClienteId(UUID valor) {
    public ClienteId {
        if (valor == null) throw new IllegalArgumentException("ClienteId não pode ser nulo");
    }
    public static ClienteId newId() {
        return new ClienteId(UUID.randomUUID());
    }
    public static ClienteId of(UUID valor) {
        return new ClienteId(valor);
    }
    public static ClienteId of(String valor) {
        return new ClienteId(UUID.fromString(valor));
    }
}