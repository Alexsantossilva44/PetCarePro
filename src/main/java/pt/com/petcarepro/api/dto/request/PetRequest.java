// PetRequest.java — REFATORADO
package pt.com.petcarepro.api.dto.request;

import pt.com.petcarepro.domain.model.pet.Especie;
import pt.com.petcarepro.domain.model.pet.Sexo;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Schema(description = "Dados para cadastro de pet")
public record PetRequest(

    @Schema(description = "ID do cliente dono do pet")
    @NotNull(message = "Cliente é obrigatório")
    UUID clienteId,

    @Schema(description = "Nome do pet", example = "Rex")
    @NotBlank(message = "Nome do pet é obrigatório")
    @Size(max = 100, message = "Nome deve ter no máximo 100 caracteres")
    String nome,

    @Schema(description = "Espécie do pet", example = "CACHORRO")
    @NotNull(message = "Espécie é obrigatória")
    Especie especie,

    @Schema(description = "Sexo do pet", example = "MACHO")
    Sexo sexo,                          // nullable → default NAO_INFORMADO no domain

    @Schema(description = "Data de nascimento", example = "2022-05-10")
    @Past(message = "Data de nascimento deve ser no passado")
    LocalDate dataNascimento,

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