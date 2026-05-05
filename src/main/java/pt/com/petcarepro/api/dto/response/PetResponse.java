// PetResponse.java
package pt.com.petcarepro.api.dto.response;

import pt.com.petcarepro.domain.model.pet.Especie;
import pt.com.petcarepro.domain.model.pet.Sexo;
import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Schema(description = "Dados completos do pet")
public record PetResponse(
    UUID id,
    UUID clienteId,
    String nome,
    Especie especie,
    Sexo sexo,
    LocalDate dataNascimento,
    int idadeAnos,              // calculado via Pet.getIdadeAnos()
    boolean filhote,            // calculado via Pet.isFilhote()
    BigDecimal pesoKg,
    String pesoFormatado,
    UUID racaId,
    String corPelagem,
    boolean ativo,
    LocalDateTime criadoEm
) {}