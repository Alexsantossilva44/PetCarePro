package pt.com.petcarepro.domain.exception;

import java.util.UUID;

public class PetNotFoundException extends DomainException {

    public PetNotFoundException(UUID id) {
        super("Pet não encontrado com id: " + id);
    }
}
