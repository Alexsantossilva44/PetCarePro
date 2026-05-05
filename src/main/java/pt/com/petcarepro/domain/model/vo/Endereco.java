// Endereco.java
package pt.com.petcarepro.domain.model.vo;

public record Endereco(
    String logradouro,
    String numero,
    String complemento, // nullable
    String bairro,
    String cidade,
    String estado,      // UF 2 chars
    String cep
) {
    public Endereco {
        if (logradouro == null || logradouro.isBlank())
            throw new IllegalArgumentException("Logradouro é obrigatório");
        if (numero == null || numero.isBlank())
            throw new IllegalArgumentException("Número é obrigatório");
        if (bairro == null || bairro.isBlank())
            throw new IllegalArgumentException("Bairro é obrigatório");
        if (cidade == null || cidade.isBlank())
            throw new IllegalArgumentException("Cidade é obrigatória");
        if (estado == null || estado.isBlank() || estado.strip().length() != 2)
            throw new IllegalArgumentException("Estado inválido: " + estado);
        if (cep != null && !cep.isBlank()) {
            String cepSomenteNumeros = cep.replaceAll("[^0-9]", "");
            if (!cepSomenteNumeros.matches("\\d{8}"))
                throw new IllegalArgumentException("CEP inválido: " + cep);
            cep = cepSomenteNumeros;
        } else {
            cep = null;
        }

        logradouro = logradouro.strip();
        numero = numero.strip();
        complemento = complemento == null ? null : complemento.strip();
        bairro = bairro.strip();
        cidade = cidade.strip();
        estado = estado.strip().toUpperCase();
    }
}