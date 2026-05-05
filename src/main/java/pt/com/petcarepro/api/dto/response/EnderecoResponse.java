// EnderecoResponse.java
package pt.com.petcarepro.api.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Endereço do cliente")
public record EnderecoResponse(
    String logradouro,
    String numero,
    String complemento,
    String bairro,
    String cidade,
    String estado,
    String cep
) {}