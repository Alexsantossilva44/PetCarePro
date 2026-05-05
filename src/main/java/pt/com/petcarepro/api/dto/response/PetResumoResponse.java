// PetResumoResponse.java  ← fecha o ClienteResponse
package pt.com.petcarepro.api.dto.response;

import pt.com.petcarepro.domain.model.pet.Especie;
import pt.com.petcarepro.domain.model.pet.Sexo;
import java.util.UUID;

public record PetResumoResponse(
    UUID id,
    String nome,
    Especie especie,
    Sexo sexo,
    int idadeAnos,
    boolean ativo
) {}