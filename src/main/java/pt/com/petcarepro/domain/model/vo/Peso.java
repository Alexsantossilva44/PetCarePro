// Peso.java
package pt.com.petcarepro.domain.model.vo;

import java.math.BigDecimal;
import java.math.RoundingMode;

public record Peso(BigDecimal valorKg) {

    private static final BigDecimal MAXIMO = new BigDecimal("200.0");
    private static final BigDecimal MINIMO = BigDecimal.ZERO;

    public Peso {
        if (valorKg == null)
            throw new IllegalArgumentException("Peso não pode ser nulo");
        if (valorKg.compareTo(MINIMO) <= 0)
            throw new IllegalArgumentException("Peso deve ser positivo");
        if (valorKg.compareTo(MAXIMO) > 0)
            throw new IllegalArgumentException("Peso máximo é 200kg");
        valorKg = valorKg.setScale(2, RoundingMode.HALF_UP);
    }

    public static Peso of(BigDecimal valor) { return new Peso(valor); }

    public String formatado() { return valorKg + " kg"; }
}