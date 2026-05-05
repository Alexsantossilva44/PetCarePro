// CPF.java
package pt.com.petcarepro.domain.model.vo;

public record CPF(String valor) {

    private static final String REGEX = "^[0-9]{3}\\.?[0-9]{3}\\.?[0-9]{3}\\-?[0-9]{2}$";

    public CPF {
        if (valor == null || !valor.matches(REGEX))
            throw new IllegalArgumentException("CPF inválido: " + valor);
        valor = normalizar(valor); // armazena sempre sem formatação
        if (!digitosValidos(valor))
            throw new IllegalArgumentException("CPF inválido: " + valor);
    }

    private static String normalizar(String cpf) {
        return cpf.replaceAll("[^0-9]", "");
    }

    public static CPF of(String valor) {
        return new CPF(valor);
    }

    private static boolean digitosValidos(String cpf) {
        if (cpf.chars().distinct().count() == 1) {
            return false;
        }
        int primeiroDigito = calcularDigito(cpf.substring(0, 9), 10);
        int segundoDigito = calcularDigito(cpf.substring(0, 9) + primeiroDigito, 11);
        return cpf.equals(cpf.substring(0, 9) + primeiroDigito + segundoDigito);
    }

    private static int calcularDigito(String base, int pesoInicial) {
        int soma = 0;
        for (int i = 0; i < base.length(); i++) {
            int digito = Character.getNumericValue(base.charAt(i));
            soma += digito * (pesoInicial - i);
        }
        int resto = soma % 11;
        return resto < 2 ? 0 : 11 - resto;
    }

    public String formatado() {
        return valor.replaceAll("(\\d{3})(\\d{3})(\\d{3})(\\d{2})", "$1.$2.$3-$4");
    }
}