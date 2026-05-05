// EnderecoRequest.java
package pt.com.petcarepro.api.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Schema(description = "Endereço do cliente")
public record EnderecoRequest(

    @Schema(description = "Logradouro", example = "Rua das Flores")
    String logradouro,

    @Schema(description = "Número", example = "42")
    String numero,

    @Schema(description = "Complemento", example = "Apto 12")
    String complemento,

    @Schema(description = "Bairro", example = "Centro")
    String bairro,

    @Schema(description = "Cidade", example = "São Paulo")
    @NotBlank(message = "Cidade é obrigatória")
    String cidade,

    @Schema(description = "Estado (UF)", example = "SP")
    @NotBlank(message = "Estado é obrigatório")
    @Size(min = 2, max = 2, message = "Estado deve ter 2 caracteres")
    String estado,

    @Schema(description = "CEP", example = "01310-100")
    String cep
) {}