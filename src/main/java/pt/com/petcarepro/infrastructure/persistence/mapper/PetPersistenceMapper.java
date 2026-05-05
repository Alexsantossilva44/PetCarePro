package pt.com.petcarepro.infrastructure.persistence.mapper;

import org.springframework.stereotype.Component;
import pt.com.petcarepro.domain.model.pet.Pet;
import pt.com.petcarepro.domain.model.vo.ClienteId;
import pt.com.petcarepro.domain.model.vo.Peso;
import pt.com.petcarepro.domain.model.vo.PetId;
import pt.com.petcarepro.domain.model.vo.RacaId;
import pt.com.petcarepro.infrastructure.persistence.entity.PetJpaEntity;

@Component
public class PetPersistenceMapper {

    public Pet toDomain(PetJpaEntity entity) {
        return Pet.reconstituir(
                PetId.of(entity.getId()),
                entity.getNome(),
                entity.getEspecie(),
                entity.getSexo(),
                entity.getDataNascimento(),
                entity.getPesoKg() != null ? Peso.of(entity.getPesoKg()) : null,
                entity.getCorPelagem(),
                ClienteId.of(entity.getCliente().getId()),
                entity.getRacaId() != null ? RacaId.of(entity.getRacaId()) : null,
                entity.isAtivo(),
                entity.getCriadoEm());
    }

    public PetJpaEntity toJpaEntity(Pet pet) {
        var entity = new PetJpaEntity();
        entity.setId(pet.getId().valor());
        entity.setNome(pet.getNome());
        entity.setEspecie(pet.getEspecie());
        entity.setSexo(pet.getSexo());
        entity.setDataNascimento(pet.getDataNascimento());
        entity.setPesoKg(pet.getPeso() != null ? pet.getPeso().valorKg() : null);
        entity.setCorPelagem(pet.getCorPelagem());
        entity.setRacaId(pet.getRacaId() != null ? pet.getRacaId().valor() : null);
        entity.setAtivo(pet.isAtivo());
        entity.setCriadoEm(pet.getCriadoEm());
        return entity;
    }
}
