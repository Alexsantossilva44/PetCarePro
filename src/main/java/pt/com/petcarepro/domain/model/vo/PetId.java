// PetId.java
package pt.com.petcarepro.domain.model.vo;

import java.util.UUID;

public record PetId(UUID valor) {
    public PetId {
        if (valor == null) throw new IllegalArgumentException("PetId não pode ser nulo");
    }
    public static PetId newId() { return new PetId(UUID.randomUUID()); }
    public static PetId of(UUID valor) { return new PetId(valor); }
    public static PetId of(String valor) { return new PetId(UUID.fromString(valor)); }
}