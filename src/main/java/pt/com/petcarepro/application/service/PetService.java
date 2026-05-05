package pt.com.petcarepro.application.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pt.com.petcarepro.application.port.out.ClienteRepositoryPort;
import pt.com.petcarepro.application.port.out.PetRepositoryPort;
import pt.com.petcarepro.domain.exception.ClienteNotFoundException;
import pt.com.petcarepro.domain.exception.PetNotFoundException;
import pt.com.petcarepro.domain.model.cliente.Cliente;
import pt.com.petcarepro.domain.model.pet.Pet;
import pt.com.petcarepro.domain.model.vo.*;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PetService {

    private final PetRepositoryPort petRepository;
    private final ClienteRepositoryPort clienteRepository;

    @Transactional
    public Pet cadastrar(Pet pet) {
        Cliente cliente = clienteRepository.buscarPorId(pet.getClienteId())
                .orElseThrow(() -> new ClienteNotFoundException(pet.getClienteId().valor()));
        cliente.adicionarPet(pet);
        return petRepository.salvar(pet);
    }

    public Pet buscarPorId(UUID id) {
        return petRepository.buscarPorId(PetId.of(id))
                .orElseThrow(() -> new PetNotFoundException(id));
    }

    public List<Pet> listarPorCliente(UUID clienteId) {
        clienteRepository.buscarPorId(ClienteId.of(clienteId))
                .orElseThrow(() -> new ClienteNotFoundException(clienteId));
        return petRepository.buscarPorCliente(ClienteId.of(clienteId));
    }

    public List<Pet> listarTodos() {
        return petRepository.buscarTodos();
    }

    @Transactional
    public Pet atualizar(UUID id, String novoNome, Peso novoPeso,
                         String novaCorPelagem, RacaId novaRaca) {
        Pet pet = buscarPorId(id);
        pet.atualizarNome(novoNome);
        if (novoPeso != null) pet.atualizarPeso(novoPeso);
        pet.atualizarCorPelagem(novaCorPelagem);
        pet.atualizarRaca(novaRaca);
        return petRepository.salvar(pet);
    }

    @Transactional
    public void desativar(UUID id) {
        Pet pet = buscarPorId(id);
        pet.desativar();
        petRepository.salvar(pet);
    }

    @Transactional
    public void reativar(UUID id) {
        Pet pet = buscarPorId(id);
        pet.reativar();
        petRepository.salvar(pet);
    }
}
