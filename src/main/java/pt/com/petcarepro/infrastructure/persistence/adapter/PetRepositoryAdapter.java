package pt.com.petcarepro.infrastructure.persistence.adapter;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import pt.com.petcarepro.application.port.out.PetRepositoryPort;
import pt.com.petcarepro.domain.model.pet.Pet;
import pt.com.petcarepro.domain.model.vo.ClienteId;
import pt.com.petcarepro.domain.model.vo.PetId;
import pt.com.petcarepro.infrastructure.persistence.entity.PetJpaEntity;
import pt.com.petcarepro.infrastructure.persistence.jpa.ClienteJpaRepository;
import pt.com.petcarepro.infrastructure.persistence.jpa.PetJpaRepository;
import pt.com.petcarepro.infrastructure.persistence.mapper.PetPersistenceMapper;

import java.util.List;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class PetRepositoryAdapter implements PetRepositoryPort {

    private final PetJpaRepository petJpaRepository;
    private final ClienteJpaRepository clienteJpaRepository;
    private final PetPersistenceMapper mapper;

    @Override
    public Pet salvar(Pet pet) {
        Optional<PetJpaEntity> existing = petJpaRepository.findById(pet.getId().valor());

        PetJpaEntity entity;
        if (existing.isPresent()) {
            PetJpaEntity e = existing.get();
            e.setNome(pet.getNome());
            e.setEspecie(pet.getEspecie());
            e.setSexo(pet.getSexo());
            e.setDataNascimento(pet.getDataNascimento());
            e.setPesoKg(pet.getPeso() != null ? pet.getPeso().valorKg() : null);
            e.setCorPelagem(pet.getCorPelagem());
            e.setRacaId(pet.getRacaId() != null ? pet.getRacaId().valor() : null);
            e.setAtivo(pet.isAtivo());
            entity = e;
        } else {
            entity = mapper.toJpaEntity(pet);
            clienteJpaRepository.findById(pet.getClienteId().valor())
                    .ifPresent(entity::setCliente);
        }

        return mapper.toDomain(petJpaRepository.save(entity));
    }

    @Override
    public Optional<Pet> buscarPorId(PetId id) {
        return petJpaRepository.findById(id.valor())
                .map(mapper::toDomain);
    }

    @Override
    public List<Pet> buscarPorCliente(ClienteId clienteId) {
        return petJpaRepository.findByCliente_Id(clienteId.valor()).stream()
                .map(mapper::toDomain)
                .toList();
    }

    @Override
    public List<Pet> buscarTodos() {
        return petJpaRepository.findAll().stream()
                .map(mapper::toDomain)
                .toList();
    }
}
