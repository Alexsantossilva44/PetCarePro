// Cliente.java
package pt.com.petcarepro.domain.model.cliente;

import pt.com.petcarepro.domain.model.pet.Pet;
import pt.com.petcarepro.domain.model.vo.*;
import lombok.Getter;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Objects;

@Getter
public class Cliente {

    private final ClienteId id;
    private ClienteNome nome;
    private CPF cpf;
    private Email email;
    private Telefone telefone;

    private Endereco endereco; // optional — pode ser null
    
    private final List<Pet> pets;
    private boolean ativo;
    private final LocalDateTime criadoEm;

    protected Cliente(ClienteId id, ClienteNome nome, CPF cpf,
                      Email email, Telefone telefone, Endereco endereco) {
        this(id, nome, cpf, email, telefone, endereco, true, LocalDateTime.now());
    }

    protected Cliente(ClienteId id, ClienteNome nome, CPF cpf,
                      Email email, Telefone telefone, Endereco endereco,
                      boolean ativo, LocalDateTime criadoEm) {
        this.id = Objects.requireNonNull(id, "ClienteId é obrigatório");
        this.nome = Objects.requireNonNull(nome, "Nome do cliente é obrigatório");
        this.cpf = Objects.requireNonNull(cpf, "CPF do cliente é obrigatório");
        this.email = Objects.requireNonNull(email, "Email do cliente é obrigatório");
        this.telefone = Objects.requireNonNull(telefone, "Telefone do cliente é obrigatório");
        this.endereco = endereco;
        this.pets = new ArrayList<>();
        this.ativo = ativo;
        this.criadoEm = validarCriadoEm(criadoEm);
    }

    // Factory Method
    public static Cliente create(ClienteNome nome, CPF cpf,
                                  Email email, Telefone telefone, Endereco endereco) {
        return new Cliente(ClienteId.newId(), nome, cpf, email, telefone, endereco);
    }

    public static Cliente reconstituir(ClienteId id, ClienteNome nome, CPF cpf,
                                       Email email, Telefone telefone, Endereco endereco,
                                       List<Pet> pets, boolean ativo, LocalDateTime criadoEm) {
        Cliente cliente = new Cliente(id, nome, cpf, email, telefone, endereco, ativo, criadoEm);
        if (pets != null) {
            for (Pet pet : pets) {
                cliente.validarPetPertenceAoCliente(pet);
            }
            cliente.pets.addAll(pets);
        }
        return cliente;
    }

    // Comportamentos ricos
    public void atualizarNome(ClienteNome novoNome) {
        this.nome = Objects.requireNonNull(novoNome, "Novo nome é obrigatório");
    }

    public void atualizarContato(Email novoEmail, Telefone novoTelefone) {
        this.email = Objects.requireNonNull(novoEmail, "Novo email é obrigatório");
        this.telefone = Objects.requireNonNull(novoTelefone, "Novo telefone é obrigatório");
    }

    public void atualizarEndereco(Endereco novoEndereco) {
        this.endereco = novoEndereco;
    }

    public void adicionarPet(Pet pet) {
        exigirClienteAtivo("adicionar pet");
        Objects.requireNonNull(pet, "Pet não pode ser nulo");
        validarPetPertenceAoCliente(pet);
        if (possuiPetComMesmoId(pet)) {
            throw new IllegalStateException("Já existe pet com o mesmo id para este cliente");
        }
        this.pets.add(pet);
    }

    public void removerPet(PetId petId) {
        exigirClienteAtivo("remover pet");
        Objects.requireNonNull(petId, "PetId não pode ser nulo");
        boolean removido = this.pets.removeIf(pet -> pet.getId().equals(petId));
        if (!removido) {
            throw new IllegalStateException("Pet não encontrado para remoção");
        }
    }

    public void desativar() {
        boolean possuiPetAtivo = pets.stream().anyMatch(Pet::isAtivo);
        if (possuiPetAtivo) {
            throw new IllegalStateException("Cliente com pets ativos vinculados não pode ser desativado");
        }
        this.ativo = false;
    }

    public void reativar() {
        this.ativo = true;
    }

    // Getter imutável
    public List<Pet> getPets() {
        return Collections.unmodifiableList(pets);
    }

    // Delegação ao VO (evita expor o VO no controller)
    public String getNomeCompleto() {
        return nome.nomeCompleto();
    }

    private void validarPetPertenceAoCliente(Pet pet) {
        if (!this.id.equals(pet.getClienteId())) {
            throw new IllegalArgumentException("Pet não pertence ao cliente informado");
        }
    }

    private boolean possuiPetComMesmoId(Pet pet) {
        return pets.stream().anyMatch(existente -> existente.getId().equals(pet.getId()));
    }

    private void exigirClienteAtivo(String operacao) {
        if (!ativo) {
            throw new IllegalStateException("Cliente inativo não pode " + operacao);
        }
    }

    private static LocalDateTime validarCriadoEm(LocalDateTime criadoEm) {
        if (criadoEm == null) {
            throw new IllegalArgumentException("Data de criação é obrigatória");
        }
        if (criadoEm.isAfter(LocalDateTime.now())) {
            throw new IllegalArgumentException("Data de criação não pode estar no futuro");
        }
        return criadoEm;
    }
}