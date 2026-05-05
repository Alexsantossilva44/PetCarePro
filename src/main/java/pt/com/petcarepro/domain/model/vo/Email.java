package pt.com.petcarepro.domain.model.vo;

public record Email(String valor) {

    private static final String REGEX = "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$";

    public Email {
        if (valor == null || valor.isBlank()) {
            throw new IllegalArgumentException("Email não pode ser vazio");
        }
        valor = valor.strip().toLowerCase();
        if (!valor.matches(REGEX)) {
            throw new IllegalArgumentException("Email inválido: " + valor);
        }
    }

    public static Email of(String valor) {
        return new Email(valor);
    }
}
