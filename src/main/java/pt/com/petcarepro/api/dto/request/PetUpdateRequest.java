package pt.com.petcarepro.api.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.util.UUID;

/**
 * Corpo para atualização de pet — apenas campos que o caso de uso altera.
 * O dono do pet não é alterável por este endpoint (use o id do recurso).
 */
@Schema(description = "Atualização parcial dos dados editáveis do pet")
public record PetUpdateRequest(

        @Schema(description = "Nome do pet", example = "Rex")
        @NotBlank(message = "Nome do pet é obrigatório")
        @Size(max = 100, message = "Nome deve ter no máximo 100 caracteres")
        String nome,

        @Schema(description = "Peso em kg", example = "12.5")
        @Positive(message = "Peso deve ser positivo")
        @DecimalMax(value = "200.0", message = "Peso máximo é 200kg")
        BigDecimal pesoKg,

        @Schema(description = "Cor da pelagem", example = "Caramelo")
        @Size(max = 100, message = "Cor de pelagem deve ter no máximo 100 caracteres")
        String corPelagem,

        @Schema(description = "ID da raça (opcional)")
        UUID racaId
) {}
