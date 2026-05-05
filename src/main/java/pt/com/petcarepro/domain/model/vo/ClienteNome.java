// ClienteNome.java
package pt.com.petcarepro.domain.model.vo;

public record ClienteNome(String primeiroNome, String sobrenome) {
    public ClienteNome {
        if (primeiroNome == null || primeiroNome.isBlank())
            throw new IllegalArgumentException("Primeiro nome é obrigatório");
        if (sobrenome == null || sobrenome.isBlank())
            throw new IllegalArgumentException("Sobrenome é obrigatório");
        primeiroNome = primeiroNome.strip();
        sobrenome = sobrenome.strip();
        if (primeiroNome.length() > 100)
            throw new IllegalArgumentException("Primeiro nome deve ter no máximo 100 caracteres");
        if (sobrenome.length() > 150)
            throw new IllegalArgumentException("Sobrenome deve ter no máximo 150 caracteres");
    }

    public String nomeCompleto() {
        return primeiroNome + " " + sobrenome;
    }
}