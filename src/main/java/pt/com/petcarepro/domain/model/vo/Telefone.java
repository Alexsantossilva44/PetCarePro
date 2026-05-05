// Telefone.java
package pt.com.petcarepro.domain.model.vo;

public record Telefone(String numero) {
    public Telefone {
        if (numero == null || numero.isBlank())
            throw new IllegalArgumentException("Telefone não pode ser vazio");
        numero = numero.replaceAll("[^0-9]", "");
        if (!numero.matches("\\d{10,11}"))
            throw new IllegalArgumentException("Telefone inválido: " + numero);
    }

    public static Telefone of(String numero) {
        return new Telefone(numero);
    }

    public String formatado() {
        if (numero.length() == 11)
            return numero.replaceAll("(\\d{2})(\\d{5})(\\d{4})", "($1) $2-$3");
        return numero.replaceAll("(\\d{2})(\\d{4})(\\d{4})", "($1) $2-$3");
    }
}