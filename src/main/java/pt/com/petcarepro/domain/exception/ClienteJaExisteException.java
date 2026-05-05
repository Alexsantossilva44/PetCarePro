package pt.com.petcarepro.domain.exception;

public class ClienteJaExisteException extends DomainException {

    public ClienteJaExisteException(String campo, String valor) {
        super("Já existe um cliente com " + campo + ": " + valor);
    }
}
