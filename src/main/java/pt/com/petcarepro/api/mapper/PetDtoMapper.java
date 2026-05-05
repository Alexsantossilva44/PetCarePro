package pt.com.petcarepro.api.mapper;

import org.springframework.stereotype.Component;
import pt.com.petcarepro.api.dto.request.PetRequest;
import pt.com.petcarepro.api.dto.response.PetResponse;
import pt.com.petcarepro.api.dto.response.PetResumoResponse;
import pt.com.petcarepro.domain.model.pet.Pet;
import pt.com.petcarepro.domain.model.vo.ClienteId;
import pt.com.petcarepro.domain.model.vo.Peso;
import pt.com.petcarepro.domain.model.vo.RacaId;

@Component
public class PetDtoMapper {

    public Pet toDomain(PetRequest request) {
        return Pet.create(
                request.nome(),
                request.especie(),
                request.sexo(),
                request.dataNascimento(),
                request.pesoKg() != null ? Peso.of(request.pesoKg()) : null,
                request.corPelagem(),
                ClienteId.of(request.clienteId()),
                request.racaId() != null ? RacaId.of(request.racaId()) : null);
    }

    public PetResponse toResponse(Pet pet) {
        return new PetResponse(
                pet.getId().valor(),
                pet.getClienteId().valor(),
                pet.getNome(),
                pet.getEspecie(),
                pet.getSexo(),
                pet.getDataNascimento(),
                pet.getIdadeAnos(),
                pet.isFilhote(),
                pet.getPeso() != null ? pet.getPeso().valorKg() : null,
                pet.getPeso() != null ? pet.getPeso().formatado() : null,
                pet.getRacaId() != null ? pet.getRacaId().valor() : null,
                pet.getCorPelagem(),
                pet.isAtivo(),
                pet.getCriadoEm());
    }

    public PetResumoResponse toResumoResponse(Pet pet) {
        return new PetResumoResponse(
                pet.getId().valor(),
                pet.getNome(),
                pet.getEspecie(),
                pet.getSexo(),
                pet.getIdadeAnos(),
                pet.isAtivo());
    }
}
