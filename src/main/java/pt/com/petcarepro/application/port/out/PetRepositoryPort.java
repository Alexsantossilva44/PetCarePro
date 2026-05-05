package pt.com.petcarepro.application.port.out;

import pt.com.petcarepro.domain.model.pet.Pet;
import pt.com.petcarepro.domain.model.vo.ClienteId;
import pt.com.petcarepro.domain.model.vo.PetId;

import java.util.List;
import java.util.Optional;

public interface PetRepositoryPort {

    Pet salvar(Pet pet);

    Optional<Pet> buscarPorId(PetId id);

    List<Pet> buscarPorCliente(ClienteId clienteId);

    List<Pet> buscarTodos();
}
