package pt.com.petcarepro.domain.exception;

import java.util.UUID;

public class ClienteNotFoundException extends DomainException {

    public ClienteNotFoundException(UUID id) {
        super("Cliente não encontrado com id: " + id);
    }
}
